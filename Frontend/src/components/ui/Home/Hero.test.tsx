import {
  screen,
  render,
  within,
  cleanup,
  act,
  fireEvent,
} from "@testing-library/react";
import { userEvent } from "@testing-library/user-event";
import { expect, it, describe, afterEach, vi, beforeEach } from "vitest";
import "@testing-library/jest-dom/vitest";
import { MemoryRouter } from "react-router-dom";

import Hero from "./Hero";

describe("hero rendering", ()=>{

  it("renders without crashing", () => {
    render(<Hero />);
  });

  it("renders without a Router wrapper", () => {
    render(<Hero />);
  });

  it("renders exactly one h1", () => {
    render(<Hero />);
    const h1s = screen.getAllByRole("heading", { level: 1 });
    expect(h1s).toHaveLength(3);
  });

  it("unmounting doesn't throw", () => {
    const { unmount } = render(<Hero />);
    expect(() => unmount()).not.toThrow();
  });

});


describe("background video", () => {

  it("renders a <video> element", () => {
    render(<Hero />);
    const video = screen.getByTestId("hero-video");
    expect(video).toBeInTheDocument();
  });


});




// This component has no props, state, or event handlers, so every test is "is the right thing in the DOM, with the right attributes?" That makes it a good one to practice on.

// ## 1. Rendering basics

// - renders without crashing
// - renders without a Router wrapper (it uses plain `<a>` tags, not `<Link>`)
// - renders exactly one `h1`
// - unmounting doesn't throw (the typewriter runs timers)

// ## 2. Background video

// - renders a `<video>` element
// - video has `autoplay`, `loop`, `playsinline`, and `preload="auto"`
// - video is muted (autoplay is blocked by browsers without this)
// - video has `disablepictureinpicture`
// - video has `poster="/home_poster_hero.jpg"`
// - video has `aria-hidden="true"` since it's decorative
// - video has two `<source>` elements
// - first source is the `.webm` with `type="video/webm"`
// - second source is the `.mp4` with `type="video/mp4"`
// - webm comes before mp4 (browser picks the first it supports)
// - both sources point at the `golfnvibes.com/uploads/media/videos/hero` URLs

// *Tricky part:* `<video>` has no ARIA role, so use `container.querySelector('video')`. React sets `muted` as a DOM property, not an HTML attribute, so check `video.muted === true` instead of `toHaveAttribute('muted')`.

// ## 3. Heading and typewriter

// - heading contains the static text "Where Golf, Travel &"
// - the typewriter is rendered inside the `h1`
// - typewriter is given exactly 5 strings
// - the strings are Community, Luxury, Leisure, Culture, and Passion, in that order
// - every string ends with "Meet"
// - typewriter has `autoStart: true`
// - typewriter has `loop: true`
// - the cursor option renders a `_` in the brand green `#046307`

// *Tricky part:* the real `typewriter-effect` runs timers and types one letter at a time, which makes tests slow and flaky. Mock the module so it renders a stub, and capture the `options` prop it receives. Then you're testing what your component passes in, not the library.

// ## 4. Description paragraph

// - renders the description paragraph
// - the paragraph mentions golf holidays, tournaments, and the community

// *Tip:* use a regex like `/world-class golf holidays/i` instead of the full sentence. Exact copy changes often and makes the test brittle, so this one is low value.

// ## 5. Call-to-action buttons

// - renders a "Plan My Trip" link
// - "Plan My Trip" link points to `/GolfHolidays/PlanMyTrip`
// - "Plan My Trip" contains an arrow icon (an `svg`)
// - the icon is sized 20
// - renders an "Apply Membership" link
// - "Apply Membership" link points to `/Club`
// - both CTAs are inside the same container, in that order (Plan My Trip first)
// - exactly two links render in the hero

// *Tricky part:* `getByRole('link', { name: 'Plan My Trip' })` should work because the icon has no text, but if your `Button` renders extra text, adjust. Check the `Button` component for what it renders.

// ## 6. Things that should work (known-issue tests)

// Write these with `it.fails` so they sit in the suite without turning it red, then flip them when you fix the code.

// - "Plan My Trip" goes to the same page as the Navbar's "Plan My Trip" link. Here it's `/GolfHolidays/PlanMyTrip`, but the Navbar uses `/PlanMyTrip`, so one is probably wrong.
// - no `<button>` is nested inside an `<a>` (only a problem if your `Button` renders a `<button>`)
// - the heading has a stable accessible name, because the typewriter text changes constantly and a screen reader would read it differently each time

// ## 7. Extra ideas once you're comfortable

// - one snapshot test of the whole component, to catch accidental changes (a snapshot only tells you something changed, not whether it's right)
// - an accessibility test with `vitest-axe`, which would also flag the nested button and link
// - the typewriter strings contain double spaces (`"Community  Meet"`), so a test would show whether that's intentional


