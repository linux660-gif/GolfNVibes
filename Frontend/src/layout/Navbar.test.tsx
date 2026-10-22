import { screen, render, within, cleanup } from '@testing-library/react'
import { expect, it, describe, afterEach, vi, } from 'vitest'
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

describe("Navbar", () => {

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
        screen.debug();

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



})



// Here's the list for this Navbar only, grouped by what each test checks. Each line is written as a test name, so you can paste them in as `it.todo(...)` and fill them in one by one.

// ## 1. Rendering (the basics)

// - renders the logo image with the correct `src` and `alt="GNV Logo"`
// - logo is wrapped in a link to `/`
// - renders all 8 desktop nav items
// - desktop items appear in the right order
// - each desktop item links to the right `href`
// - each desktop label appears twice (the hover roll effect uses a duplicate)
// - renders the "Book a trip" button
// - renders the mobile toggle icon
// - mobile menu is not in the document on first render

// ## 2. Active page highlighting

// - Home is highlighted when the path is `/`
// - each of the other 7 items is highlighted when the path matches its link (try `it.each`)
// - only one item is highlighted at a time
// - highlighted item has the dark text and the white background indicator
// - non-highlighted items have the white text and no indicator
// - nothing is highlighted on an unknown path like `/xyz`
// - nothing is highlighted on `/about` (lowercase) or `/About/` (trailing slash), since the match is strict

// *Tricky part:* the component reads `location.pathname`, not React Router, so you set the path with `window.history.pushState`.

// ## 3. Desktop clicks

// - clicking each nav item calls `navigate` with that item's link
// - `navigate` is called exactly once per click
// - `navigate` is not called on render or hover
// - clicking one item doesn't call `navigate` with a different link

// *Tricky part:* mock `useNavigate` so you can check the calls.

// ## 4. Mobile menu open and close

// - clicking the toggle opens the menu
// - the open menu shows all 8 items, in order, with correct hrefs
// - there is a separator line under each item (8 `hr`s)
// - clicking the toggle again closes the menu
// - the toggle icon changes between menu and close when opened (hard to assert, since the icons have no labels)
// - the menu can be reopened after closing
// - clicking outside closes the menu
// - clicking outside does nothing when the menu is already closed
// - clicking a mobile link doesn't call `navigate` (they're plain anchors)

// *Tricky part:* `useClickOutside` is your own hook. Either mock it and call the handler it received, or test the real behavior with `user.click(document.body)`. Mocking is simpler to start with.

// ## 5. Background on scroll

// - background is transparent on first render
// - background becomes solid after a scroll event
// - background is solid while the mobile menu is open, even without scrolling
// - background stays solid after scrolling, even after the menu closes
// - background is solid when both scrolled and open

// *Tricky part:* use `fireEvent.scroll(window)`. Check the `bg-[#025938]` class on the outer `<nav>`.

// ## 6. Bugs to catch (tests that describe how it *should* work)

// - active item follows the router location instead of `window.location`
// - background returns to transparent when scrolled back to the top
// - scroll listener is registered once, not on every render
// - scroll listener is removed when the component unmounts
// - no `<button>` is nested inside an `<a>`
// - the mobile toggle can be found as a button with a label like "menu"
// - "Book a trip" actually goes somewhere (it currently has no `href` or `onClick`)

// *Tip:* vitest's `it.fails` lets these sit in the suite without turning it red. They flip to failing once you fix the bug.

// ## 7. Extra ideas once you're comfortable

// - the toggle is reachable and operable by keyboard (Tab, Enter)
// - renders without crashing inside a `MemoryRouter`
// - unmounting doesn't throw
// - clicking the logo link goes to `/`

// If you'd like a starting point, try section 2 first. It's small and uses `it.each`, which is a useful pattern to learn. Paste what you write and I'll review it.