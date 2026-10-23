import { screen, render, within, cleanup, act, fireEvent } from '@testing-library/react'
import { userEvent } from "@testing-library/user-event"
import { expect, it, describe, afterEach, vi, beforeEach, } from 'vitest'
import '@testing-library/jest-dom/vitest'
import { MemoryRouter} from 'react-router-dom'

import Navbar from './Navbar'

const EXPECTED_ITEMS = [
  { item: 'Home', link: '/' },
  { item: 'About Us', link: '/About' },
  { item: 'Plan My Trip', link: '/PlanMyTrip' },
  { item: 'Events & Tournaments', link: '/Tournaments' },
  { item: 'The Club', link: '/Club' },
  { item: 'Gallery', link: '/Gallery' },
  { item: 'Partners', link: '/Partners' },
  { item: 'Contacts', link: '/ContactUs' },
]

const ACTIVE_TEXT = 'relative hover:cursor-pointer font-medium transition focus:outline-none text-sm p-1 tracking-wide text-[#1A2E26] items-center p-2'
const SOLID_BG = 'bg-[#025938]'
const SOLID_BG_DARK = 'dark:bg-[#1A2E26]'

const mocks = vi.hoisted(() => ({
  navigate: vi.fn(),
  clickOutside: undefined as undefined | (() => void),
  clickOutsideRef: { current: null },
}))



vi.mock('react-router-dom', async () => {
  const actual = await vi.importActual<typeof import('react-router-dom')>('react-router-dom')
  return { ...actual, useNavigate: () => mocks.navigate }
});

vi.mock('../hooks/useClickOutside', () => ({
    useClickOutside: (handler: () => void) => {
    mocks.clickOutside = handler
    return mocks.clickOutsideRef
  },
}))

vi.mock("motion/react", async () => {

    const React = await import('react');

    const MOTION_ONLY_PROPS = new Set([
        'initial',
        'animate',
        'exit',
        'variants',
        'transition',
        'whileHover',
        'whileTap',
        'whileInView',
        'layout',
    ]);

    const cache = new Map<string, unknown>();

    const motion = new Proxy({} as Record<string,unknown>, {
        get(_target, tag:string){
            if(!cache.has(tag)){
                cache.set(
                    tag, React.forwardRef<HTMLElement, Record<string, unknown>>(
                        ({ children, layoutId, ...props }, ref)=>{
                            const domProps = Object.fromEntries(
                                Object.entries(props).filter(([key]) => !MOTION_ONLY_PROPS.has(key))
                            )
                        return React.createElement(
                            tag, { ...domProps,ref,'data-layout-id':layoutId as string | undefined  },
                            children as React.ReactNode
                        )
                        })
                        )
            }
            return cache.get(tag)
        }
    })

    return {
    motion,
    AnimatePresence: ({ children }: { children?: React.ReactNode }) =>
      React.createElement(React.Fragment, null, children),
  }

});

function setScrollY(value: number) {
  Object.defineProperty(window, 'scrollY', { configurable: true, writable: true, value })
}

const blockNavigation = (e: Event) => e.preventDefault()

beforeEach(() => {
  mocks.navigate.mockClear()
  mocks.clickOutside = undefined
  document.addEventListener('click', blockNavigation)
})

afterEach(() => {
  document.removeEventListener('click', blockNavigation)
  window.history.pushState({}, '', '/')
  setScrollY(0)
  vi.restoreAllMocks()
})


function renderNavbar(route = '/'){
   
    return render(
        <MemoryRouter initialEntries={[route]}>
            <Navbar />
        </MemoryRouter>
    )
}

afterEach(() => {
    cleanup();
});

describe("Navbar Rendering", () => {

    it("renders the logo image with correct attrributes and route logo", () => {
        renderNavbar();
        const logo = screen.getByAltText("GNV Logo");

        expect(logo).toHaveAttribute('src','https://golfnvibes.com/uploads/media/images/logo.png');
        expect(logo).toHaveAttribute("loading", 'eager');
        expect(logo.closest('a')).toHaveAttribute("href", '/')

    });

    it("renders every desktop nav items as links with the right href and in order", () => {
        renderNavbar()

        const links = screen.getAllByTestId("desktopNavs");

        const hrefs = links.map((link) => link.getAttribute('href'))

        expect(hrefs).toEqual(EXPECTED_ITEMS.map((i) => i.link));
    });

   

    it.each(EXPECTED_ITEMS)('renders the "$item" twice for hover roll effect', ({ item }) => {
        renderNavbar();

        const links = screen.getAllByTestId('desktopNavs');

        const linkElement = links.find((l) => l.textContent?.includes(item));
        
        expect(linkElement).toBeDefined()

        const textElements = within(linkElement!).getAllByText(item);

        expect(textElements).toHaveLength(2);
    });

    it('renders the "Book a trip" button', () => {

    renderNavbar()

    const button = screen.getByTestId('rightNavButton')

    expect(button.textContent).toEqual('Book a trip');

    expect(button.closest('a')).toHaveAttribute('href', '/Tournaments');
  });



});


describe("Navbar active route HighLighting", () => {

    it('highlights Home by default on "/"',() =>{
        renderNavbar();

        const home = screen.getByTestId('homeTab');

        expect(home).toHaveClass(ACTIVE_TEXT);

        expect(home.querySelector('[data-layout-id = "active-tab"]')).toBeInTheDocument();
    });


    it.each(EXPECTED_ITEMS)('highlights only "$item" when the path is $link', ({ link }) => {
        window.history.pushState({}, '', link);
        renderNavbar();

        const navContainers = screen.getAllByTestId('desktopNavs');

        navContainers.forEach((container) => {
        const anchor = container.closest('a') || container.querySelector('a');
        const href = anchor?.getAttribute('href');
      
        const button = container.querySelector('button') || anchor?.querySelector('button');
        const activeTab = button?.querySelector('[data-layout-id="active-tab"]');

        if (href === link) {
            expect(button).toHaveClass(ACTIVE_TEXT);
            expect(activeTab).toBeInTheDocument();
        } else {
            expect(button).not.toHaveClass(ACTIVE_TEXT);
        }
        });
  });

  it.each(['/tournament','/Tournament/', '/not-real-page'])('highlights nothing for "%s"',(invalidPath) => {
        window.history.pushState({}, '', invalidPath)
        renderNavbar();

        const navContainers = screen.getAllByTestId('desktopNavs');
    
        navContainers.forEach((container) => {

        const button = container.querySelector('button') || container.querySelector('a');
        expect(button).not.toHaveClass(ACTIVE_TEXT);

        const activeTab = button?.querySelector('[data-layout-id="active-tab"]')

        if(activeTab){
             expect(activeTab).not.toBeVisible();
            
        }
    })
});

});



describe('Navbar desktop navigation', () => {

     it.each(EXPECTED_ITEMS)('navigates to ("$link") when "$item" is clicked', async ({item, link })=> {
        window.history.pushState({}, '', link);

        const user = userEvent.setup();

        renderNavbar();

        const navButton = screen.getByRole('button', {name: new RegExp(item, 'i')});

        await user.click(navButton);

        expect(navButton).toHaveClass(ACTIVE_TEXT);

        const activeTab = navButton.querySelector('[data-layout-id="active-tab"]');
        
        expect(activeTab).toBeInTheDocument();
       

     });

    it.each(EXPECTED_ITEMS)('calls navigate("$link") when "$item" is clicked', async ({item, link }) => {
        const user = userEvent.setup()
        renderNavbar()

        const navButton = screen.getByRole('button', { name: new RegExp(item, 'i') })

        await user.click(navButton);

        expect(mocks.navigate).toHaveBeenCalledTimes(1)
        expect(mocks.navigate).toHaveBeenCalledWith(link)
  });


  it('does not navigate when the page is merely rendered or hovered', async () => {

    const user = userEvent.setup();

    renderNavbar();

    const aboutButton = screen.getByRole('button',{name: /about/i});

    await user.hover(aboutButton);

    expect(mocks.navigate).not.toHaveBeenCalled();

    const homeButton = screen.getByRole('button',{name: /home/i});

    await user.hover(homeButton);

    expect(mocks.navigate).not.toHaveBeenCalled();
  });

});


describe('Navbar mobile menu',()=> {

     it('opens when the toggle is clicked', async () => {

        const user = userEvent.setup();

        renderNavbar();

        const mobileButton = screen.getByTestId('openMobileNav');

        await user.click(mobileButton);

        const mobileContainer = screen.getByTestId('mobileNav');

        expect(mobileContainer).toBeInTheDocument();

     });


     it('lists every nav item with the right href, in order, when open', async () => {

        const user = userEvent.setup();

        renderNavbar();

        const mobileButton = screen.getByTestId('openMobileNav');

        await user.click(mobileButton);

        const links = screen.getAllByTestId("mobileNavItems")

        const hrefs = links.map((link) => link.getAttribute('href'))

        expect(hrefs).toEqual(EXPECTED_ITEMS.map((i) => i.link));

        const contents = links.map((link) => link.textContent);

        expect(contents).toEqual(EXPECTED_ITEMS.map((i) => i.item));

     });


    it('renders a separator under each mobile item', async () => {
        const user = userEvent.setup()

        renderNavbar()

        const mobileButton = screen.getByTestId('openMobileNav');

        await user.click(mobileButton);

        const mobileContainer = screen.getByTestId('mobileNav');


        expect(mobileContainer!.querySelectorAll('hr')).toHaveLength(EXPECTED_ITEMS.length)
  });


  it('closes when the close button is clicked', async () => {
    const user = userEvent.setup()
    
    renderNavbar()

    
    const mobileButton = screen.getByTestId('openMobileNav');

    await user.click(mobileButton);

    const mobileContainer = screen.getByTestId('mobileNav');

    const closeMobileButton = screen.getByTestId('closeMobileNav');

    await user.click(closeMobileButton);

    expect(mobileContainer).not.toBeInTheDocument()
  });


  it('closes when the toggle is clicked a second time', async () => {
    const user = userEvent.setup()
    
    renderNavbar()
    
    const mobileButton = screen.getByTestId('navigateInMobile');

    await user.click(mobileButton)

    const mobileContainer = screen.getByTestId('mobileNav');

    expect(mobileContainer).toBeInTheDocument()

    await user.click(mobileButton)
    
     expect(mobileContainer).not.toBeInTheDocument()
  });


  it('closes when the click-outside handler fires', async () => {
   const user = userEvent.setup();
    
    renderNavbar();
    
    const mobileButton = screen.getByTestId('navigateInMobile');

    await user.click(mobileButton);

    const mobileContainer = screen.getByTestId('mobileNav');

    expect(mobileContainer).toBeInTheDocument();

    act(() => mocks.clickOutside?.());

    expect(mobileContainer).not.toBeInTheDocument();

  });

   it('can be reopened after being closed', async () => {

    const user = userEvent.setup();
    
    renderNavbar();
    
    const mobileButton = screen.getByTestId('openMobileNav');

    await user.click(mobileButton);

    expect(screen.getByTestId('mobileNav')).toBeInTheDocument();

    act(() => mocks.clickOutside?.());

    expect(screen.queryByTestId('mobileNav')).not.toBeInTheDocument();

    const openButton = screen.getByTestId('openMobileNav');

    await user.click(openButton);

    expect(screen.getByTestId('mobileNav')).toBeInTheDocument();
   
  });

  it('does not call navigate for mobile links (they are plain anchors)', async () => {

    const user = userEvent.setup();
    
    renderNavbar();

    const mobileButton = screen.getByTestId('openMobileNav');

    await user.click(mobileButton);

    const links = screen.getAllByTestId("mobileNavItems");

    await user.click(links[0]);

    expect(mocks.navigate).not.toHaveBeenCalled();
  });

});
  
describe('Navbar background', () => {
    it('is transparent at the top of the page with the menu closed', () => {

        renderNavbar()

        expect(screen.getByTestId("rootNav")).not.toHaveClass(SOLID_BG);

        expect(screen.getByTestId("rootNav")).not.toHaveClass(SOLID_BG_DARK);
    })

    it('becomes solid once the page is scrolled', () => {

        renderNavbar();

        setScrollY(200);

        fireEvent.scroll(window);

        expect(screen.getByTestId("rootNav")).toHaveClass(SOLID_BG, SOLID_BG_DARK)
    })

    it('is solid while the mobile menu is open, even when not scrolled', async () => {

        const user = userEvent.setup();
    
        renderNavbar();

        await user.click(screen.getByTestId("navigateInMobile"));

        expect(screen.getByTestId("rootNav")).toHaveClass(SOLID_BG, SOLID_BG_DARK);

    });

    it('stays solid after scrolled, even once the menu is closed', async () => {
        const user = userEvent.setup()
    
        renderNavbar();
    
        setScrollY(200);
    
        fireEvent.scroll(window);

        await user.click(screen.getByTestId("navigateInMobile"));
    
        await user.click(screen.getByTestId("navigateInMobile"));

        expect(screen.getByTestId('rootNav')).toHaveClass(SOLID_BG);
    });

    it('is solid when the menu is open and the page is scrolled', async () => {

        const user = userEvent.setup();
    
        renderNavbar();

        setScrollY(200);

        fireEvent.scroll(window);

        await user.click(screen.getByTestId("navigateInMobile"));

        expect(screen.getByTestId("rootNav")).toHaveClass(SOLID_BG, SOLID_BG_DARK)
    });

});

describe('Navbar known issues', () => {
  it.fails('highlights the active item from the router location, not window.location', () => {

    renderNavbar('/Gallery');

    expect(screen.getByRole('button', { name: /gallery/i})).toHaveClass(ACTIVE_TEXT)
  })



  it.fails('returns to transparent when scrolled back to the top', () => {
    renderNavbar();

    setScrollY(200);

    fireEvent.scroll(window);

    setScrollY(0);

    fireEvent.scroll(window);

    expect(screen.getByTestId("rootNav")).not.toHaveClass(SOLID_BG)
  });

  it.fails('registers the scroll listener once, not on every render', () => {

    const addSpy = vi.spyOn(window, 'addEventListener');

    const { rerender } = renderNavbar();

    rerender(
      <MemoryRouter>
        <Navbar />
      </MemoryRouter>,
    )

    const scrollRegistrations = addSpy.mock.calls.filter(([type]) => type === 'scroll');

    expect(scrollRegistrations).toHaveLength(1);

  });

  it.fails('removes the scroll listener when unmounted', () => {
    const removeSpy = vi.spyOn(window, 'removeEventListener')
    const { unmount } = renderNavbar()

    unmount()

    expect(removeSpy.mock.calls.some(([type]) => type === 'scroll')).toBe(true)
  });

  it.fails('does not nest a <button> inside an <a>', () => {
    
    renderNavbar()

    expect(screen.getByTestId('desktopContainer').querySelector('a button')).toBeNull()
  });

  it.fails('exposes the mobile menu toggle as a labelled button', () => {
    renderNavbar()

    expect(screen.getByRole('button', { name: /menu/i })).toBeInTheDocument()
  });

});