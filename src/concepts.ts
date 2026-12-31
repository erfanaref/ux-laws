import {
  MousePointerClick, ListTree, LayoutGrid, Type, Palette, Moon, Layers,
  SquareMousePointer, MessageSquareDot, Zap, Blend,
} from 'lucide-react'
import {
  Shop, Trip, Address, Article, Orders, Files, Menu, Actions, Newsletter, CopyCode, Destination,
} from './examples'

export const concepts = [
  {
    id: 'affordances',
    title: 'Affordances & Signifiers',
    icon: MousePointerClick,
    example: Shop,
    intro: 'Affordances are what you can do with an interface. Signifiers are the visual cues that show you how to do it.',
    bad: {
      title: 'Unclear choices',
      detail: 'Every size looks the same, even the sold-out one. Shoppers have to guess what they selected and may add the wrong size to their bag.',
    },
    good: {
      title: 'Clear visual cues',
      detail: 'Outlined buttons invite a click, blue marks the selected size, and a strikeout shows what’s sold out. Shoppers can check their choice before adding it.',
    },
    tip: 'Show what’s clickable, selected, and unavailable before people commit. Try choosing a size in each example to see the difference.',
  },
  {
    id: 'visual-hierarchy',
    title: 'Visual Hierarchy',
    icon: ListTree,
    example: Trip,
    intro: 'Size, weight, contrast, and position tell people where to look first. Give the information behind their next decision the most emphasis.',
    bad: {
      title: 'Everything competes',
      detail: 'The train number gets as much attention as the fare. Travelers have to read every line to compare trips, slowing down booking.',
    },
    good: {
      title: 'The route comes first',
      detail: 'Bold stops and a connecting line show the direction of travel. A consistent price position makes it easier to compare fares and choose a train.',
    },
    tip: 'Glance at each ticket for a second. Can you name the destination and the fare? Make those details easy to spot across every search result.',
  },
  {
    id: 'layout',
    title: 'Grids, Layouts & Spacing',
    icon: LayoutGrid,
    example: Address,
    intro: 'A grid aligns related elements. The space between them tells people which labels, fields, and actions belong together.',
    bad: {
      title: 'Labels drift away',
      detail: 'Uneven gaps and mismatched field edges make it easy to pair a label with the wrong box. A missed postal code can hold up checkout.',
    },
    good: {
      title: 'Spacing shows relationships',
      detail: 'Each label sits close to its field. Aligned edges and larger gaps between groups let shoppers scan a delivery address and catch mistakes.',
    },
    tip: 'Start with spacing in multiples of 4 px. Try 12 columns on desktop, 8 on tablets, and 4 on phones. Keep related fields together as the grid changes.',
  },
  {
    id: 'typography',
    title: 'Typography & Font Sizing',
    icon: Type,
    example: Article,
    intro: 'Type size, line height, and letter spacing shape the rhythm of reading. A small set of styles can carry an entire interface.',
    bad: {
      title: 'A tiring read',
      detail: 'The headline breaks into disconnected lines while the body text runs together. Readers can miss the trail advice or leave the article early.',
    },
    good: {
      title: 'An easy reading rhythm',
      detail: 'A compact headline and open body text separate the main idea from the details. Hikers can scan the guide and find what to pack.',
    },
    tip: 'For large headings, try −2% to −3% letter spacing and 110–120% line height. Give body text more breathing room. A dashboard needs a smaller scale than a landing page.',
  },
  {
    id: 'color',
    title: 'Color Theory',
    icon: Palette,
    example: Orders,
    intro: 'A color ramp gives one hue several jobs, from soft backgrounds to strong accents. Consistent status colors help people spot what needs attention.',
    bad: {
      title: 'Mixed signals',
      detail: 'A failed order looks reassuringly green while a paid one looks urgent. Staff may chase a settled invoice and overlook a failed payment.',
    },
    good: {
      title: 'Color with a purpose',
      detail: 'Green confirms payment, amber signals a wait, and red flags failure. Icons and labels keep the queue readable even without color.',
    },
    tip: 'Build lighter tints and darker shades from your brand color. Use them for selection and emphasis, and reserve distinct colors for success, warning, and danger.',
  },
  {
    id: 'dark-mode',
    title: 'Dark Mode',
    icon: Moon,
    example: Files,
    intro: 'On a dark canvas, lighter surfaces can show which layer sits on top. Adjust text and accent colors for the lower light level.',
    bad: {
      title: 'Layers blend together',
      detail: 'A black shadow disappears into the background. The panel edge is hard to find, and the bright accent pulls attention away from file names.',
    },
    good: {
      title: 'Depth through lightness',
      detail: 'A lighter panel groups the files and a muted highlight marks the current one. People can check which document they’re about to open.',
    },
    tip: 'Switch between files. Check that background, panel, and selection remain distinct even when you remove every shadow.',
  },
  {
    id: 'shadows',
    title: 'Shadows',
    icon: Layers,
    example: Menu,
    intro: 'A shadow suggests distance between surfaces. Its softness, offset, and opacity help people understand what sits above the page.',
    bad: {
      title: 'The shadow takes over',
      detail: 'A hard black edge cuts across the rows and competes with the menu. People can lose track of which project they’re editing.',
    },
    good: {
      title: 'A menu that floats',
      detail: 'A soft shadow lifts the menu just above the list. The project stays visible so people can confirm the target before making a change.',
    },
    tip: 'Open the project menu with the three dots. Start with a small vertical offset, a wide blur, and low opacity. Increase elevation only when a layer needs it.',
  },
  {
    id: 'buttons',
    title: 'Icons & Buttons',
    icon: SquareMousePointer,
    example: Actions,
    intro: 'Icons help people recognize actions. Button size, spacing, and emphasis make the main action easy to find and hit.',
    bad: {
      title: 'Competing actions',
      detail: 'Oversized icons squeeze the labels and both actions look equally important. A rushed writer could discard edits while trying to save.',
    },
    good: {
      title: 'One clear priority',
      detail: 'A filled Save button stands out beside a quiet Cancel action. Balanced padding leaves a comfortable target and reduces accidental taps.',
    },
    tip: 'Match icon size to the text line height. Try twice as much horizontal padding as vertical padding, and use a ghost button for the secondary action.',
  },
  {
    id: 'feedback',
    title: 'Feedback & States',
    icon: MessageSquareDot,
    example: Newsletter,
    intro: 'Controls should show when an action is possible, in progress, complete, or blocked. Each state answers a question about what to do next.',
    bad: {
      title: 'A silent form',
      detail: 'The button looks the same after every click. Visitors may retry a successful signup or leave without fixing an invalid address.',
    },
    good: {
      title: 'A visible response',
      detail: 'A specific error explains how to fix the address. The button blocks repeat clicks while saving and confirms success, reducing duplicate submissions.',
    },
    tip: 'Try an incomplete email, then a valid one. Test hover, keyboard focus, press, disabled, loading, warning, error, and success states. This demo stays on your device.',
  },
  {
    id: 'micro-interactions',
    title: 'Micro Interactions',
    icon: Zap,
    example: CopyCode,
    intro: 'A small response at the point of action can answer “Did that work?” without interrupting the task.',
    bad: {
      title: 'No confirmation',
      detail: 'Copying the code leaves the screen unchanged. Shoppers may click repeatedly or switch apps to check their clipboard before checkout.',
    },
    good: {
      title: 'Confirmation in context',
      detail: 'A checkmark and a brief message appear beside the code. Shoppers know it’s ready to paste and can move straight to checkout.',
    },
    tip: 'Copy the discount code from each example. Keep feedback close to the trigger, let it clear itself, and preserve the message when motion is reduced.',
  },
  {
    id: 'overlays',
    title: 'Overlays',
    icon: Blend,
    example: Destination,
    intro: 'Photos change from one card to the next. An overlay creates a predictable area of contrast for text on top of an image.',
    bad: {
      title: 'Details get lost',
      detail: 'White letters disappear into reflections on the lake. Travelers may miss the trip length and have to open each result to compare tours.',
    },
    good: {
      title: 'Contrast where it counts',
      detail: 'A gradient darkens the area behind the caption and leaves the mountains clear. Travelers can read the details while browsing destinations.',
    },
    tip: 'Test captions against the brightest and busiest photos in your collection. Use a gradient or progressive blur where the text sits, then check contrast again.',
  },
]
