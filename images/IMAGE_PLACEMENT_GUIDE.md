# Image Placement Guide

## Required Images

Place these two images in the `images/` folder:

### 1. Hero Background Image
- **Filename**: `hero-background.jpg`
- **Location**: `images/hero-background.jpg`
- **Description**: Medical consultation scene with doctors and patient in hospital room
- **Usage**: Background image for the hero section on the home page (index.html)
- **Recommended Size**: 1920x1080px or larger
- **Format**: JPG

### 2. Hospital Logo
- **Filename**: `hospital-logo.png`
- **Location**: `images/hospital-logo.png`
- **Description**: Hospital icon with red medical cross, building design
- **Usage**: Logo in navigation bar (top left) on all pages
- **Recommended Size**: 100x100px or larger (will be scaled to 40px height)
- **Format**: PNG (with transparency preferred)

## Quick Setup Steps

1. **Create the images folder** (if it doesn't exist):
   ```
   mkdir images
   ```

2. **Save the medical consultation image** as:
   - `hospital hero image.jpg`

3. **Save the hospital icon** as:
   - `images/hospital-logo.png`

4. **Verify the paths**:
   - Logo: All HTML files reference `images/hospital-logo.png`
   - Hero background: CSS references `..hospital hero image.jpg` (from css/ folder)

## Image Paths in Code

### Logo (All Pages)
- Path: `images/hospital-logo.png`
- Used in: index.html, about.html, services.html, technology.html, contact.html, admin_dashboard.html

### Hero Background (Home Page Only)
- Path: `../images/hero-background.jpg` (relative to css/styles.css)
- Used in: index.html hero section

## Testing

After placing images:
1. Open `index.html` in a browser
2. Check that the logo appears in the top-left navigation
3. Check that the hero section shows the medical consultation background
4. Navigate to other pages to verify logo appears everywhere

## Troubleshooting

If images don't appear:
1. Check file names match exactly (case-sensitive)
2. Verify images are in the `images/` folder at project root
3. Check browser console for 404 errors
4. Ensure image file extensions match (.jpg vs .jpeg, .png vs .PNG)

