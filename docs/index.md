# Tessera documentation

Tessera is a Shopify Online Store 2.0 theme built from blocks and color schemes.
This guide covers setup, sections, blocks and the most common questions.

- [Get support](support)
- [Changelog](changelog)

## 1. Install and set up

1. In your Shopify admin go to **Online Store > Themes** and add Tessera to your library.
2. Choose **Customize** to open the theme editor.
3. Open **Theme settings** and set your logo, fonts, colors and layout.
4. Add your products and collections, then fill the sections on the home page.
5. Set your header and footer menus in **Content > Menus**.

Tip: duplicate your theme before you make big changes or edit code.

## 2. Theme settings

| Group | What it controls |
| --- | --- |
| Colors | Color schemes. Each scheme has page, tile, accent, primary button, secondary button, link and input colors with hover states. |
| Branding | Logo and favicon. |
| Typography | Heading and body fonts and the heading size. |
| Layout | Page width, corner radius and spacing. |
| Product cards | Hover button labels, button shape and position, hover colors. |
| Color swatches | Which product options show as swatches, swatch shape and size. |

### Color schemes

Every section has a **Color scheme** setting. Add, edit or remove schemes in
**Theme settings > Colors**. The first scheme sets the page background and text.
Changing the scheme of a section changes its background, text, buttons, links and inputs.

## 3. Sections

| Section | Use it for |
| --- | --- |
| Announcement bar | Rotating messages above the header. Add one block per message. |
| Header and footer | Logo, menus, search, account and cart. Both accept a color scheme. |
| Slideshow | Large hero images with text and buttons. |
| Banner grid, Mosaic | Image tiles that link to collections or pages. |
| Product tabs | Tabs that each show a collection. |
| Product grid | Pick products one by one with Product card blocks. |
| Featured product | One product with its buy buttons. Image left or right. |
| Image with text | An image beside text, or text over the image. |
| Testimonials | A slider of customer quotes. Add one block per quote. |
| FAQ | An accordion of questions. Optional search engine markup. |
| Custom section | Any combination of blocks. |
| Rich text, Features, Custom liquid, Contact form | Content for any page. |
| Recently viewed, Related products | Product sliders. |

## 4. Blocks

Blocks can be added to **Custom section**, **Image with text** and **Product grid**,
and inside a **Group**.

| Block | Options |
| --- | --- |
| Group | Direction, alignment, gap, wrap, width, background, border, corner radius, padding. Groups can be nested. |
| Rich text | Text style (small, paragraph, large, heading 1 to 6), alignment, uppercase, color, maximum width. |
| Button | Label, link, primary, secondary or link style, full width. |
| Image | Image, link, aspect ratio, width, corner radius. |
| Spacer, Divider | Space and lines between blocks. |
| Product card | A product card with child blocks for image, vendor, title, price and swatches. |

### Product cards

Collection, search, related and recently viewed products use a **Product card**
block. Open the section in the editor, select the Product card and change its
child blocks: reorder, hide or add blocks, change the image ratio, hover image,
badges and the quick add and quick view buttons.

## 5. Product page

- Variant picker with swatches, short description, SKU, categories and tags.
- Sticky add to cart bar, quantity next to the button, share buttons.
- Popup links (delivery, returns, size guide) that show a page, or a contact form when the page is empty.
- Product details tabs. Each tab is one block with its own content.
- Related and recently viewed sliders.

## 6. Cart

- Cart drawer with free shipping bar, order note, coupon code and upsell slider.
- Cart page with quantity steppers, order note and coupon code.

## 7. Collections and search

- Filter drawer with price slider, sorting and grid layout buttons.
- Predictive search in the header.
- Collection list page with title banner and card style options.

## 8. Frequently asked questions

**How do I change the colors?**
Go to **Theme settings > Colors** and edit a scheme. Pick a scheme for each section
with the **Color scheme** setting.

**How do I change what a product card shows?**
In the editor open a collection page, select the Product card block and edit its
child blocks.

**Why do I see a placeholder instead of my product?**
The Product card needs a product. Inside product lists this is automatic. For a
card added by hand, pick the product in its settings.

**How do I show product colors as swatches?**
Go to **Theme settings > Color swatches** and list the option names, for example `Color, Colour`.
Add a swatch color or image to the option value in Shopify.

**How do I add a FAQ to the home page?**
Choose **Add section > FAQ**, then add one block per question.

**Why do my changes not show on the store?**
Reload the editor. If you connect the theme to GitHub, check the sync status in
Shopify for file errors.

**Can I edit the code?**
Yes. Duplicate your theme first. Code changes are not covered by support, and a
Shopify Partner can help if you need custom work.
