# Images Reference Guide

This document lists all high-quality images used throughout the General Hospital website, sourced from Unsplash (free, high-quality stock photos).

## Image Sources

All images are loaded from Unsplash using their CDN with optimized parameters:
- Format: JPG
- Quality: 80 (q=80)
- Responsive sizing with width/height parameters
- Lazy loading for performance (except logo)

## Images by Page

### Navigation Logo (All Pages)
- **Source**: `https://images.unsplash.com/photo-1631815588090-d4bfec5b1ccb?w=100&h=100&fit=crop&q=80`
- **Description**: Medical cross/healthcare symbol
- **Usage**: Logo in navigation bar
- **Loading**: Eager (loads immediately)

### Home Page (index.html)

#### Hero Section
- **Source**: `https://images.unsplash.com/photo-1576091160399-112ba8d25d1f?w=800&h=600&fit=crop&q=80`
- **Description**: Professional healthcare team providing medical care
- **Alt Text**: "Professional healthcare team providing medical care"
- **Dimensions**: 800x600px

#### Home Health Care Section
- **Source**: `https://images.unsplash.com/photo-1559757148-5c350d0d3c56?w=800&h=600&fit=crop&q=80`
- **Description**: Home health care monitoring with medical devices
- **Alt Text**: "Home health care monitoring with medical devices"
- **Dimensions**: 800x600px

### About Page (about.html)

#### Hospital Facility
- **Source**: `https://images.unsplash.com/photo-1519494026892-80bbd2d6fd0d?w=800&h=600&fit=crop&q=80`
- **Description**: Modern hospital facility building exterior
- **Alt Text**: "Modern hospital facility building exterior"
- **Dimensions**: 800x600px

#### Quality Metrics
- **Source**: `https://images.unsplash.com/photo-1551288049-bebda4e38f71?w=800&h=600&fit=crop&q=80`
- **Description**: Healthcare data analytics and quality metrics dashboard
- **Alt Text**: "Healthcare data analytics and quality metrics dashboard"
- **Dimensions**: 800x600px

### Services Page (services.html)

#### Home Health Monitoring
- **Source**: `https://images.unsplash.com/photo-1582719471384-894fbb16e074?w=800&h=600&fit=crop&q=80`
- **Description**: Nurse checking patient vital signs at home
- **Alt Text**: "Nurse checking patient vital signs at home"
- **Dimensions**: 800x600px

#### Lifeline Emergency Device
- **Source**: `https://images.unsplash.com/photo-1559757175-0eb30cd8c063?w=800&h=600&fit=crop&q=80`
- **Description**: Medical alert button and emergency response device
- **Alt Text**: "Medical alert button and emergency response device"
- **Dimensions**: 800x600px

### Technology Page (technology.html)

#### Remote Monitoring Device
- **Source**: `https://images.unsplash.com/photo-1551601651-2a8555f1a136?w=800&h=600&fit=crop&q=80`
- **Description**: Remote patient monitoring medical device and equipment
- **Alt Text**: "Remote patient monitoring medical device and equipment"
- **Dimensions**: 800x600px

#### Digital Data Transmission
- **Source**: `https://images.unsplash.com/photo-1551288049-bebda4e38f71?w=800&h=600&fit=crop&q=80`
- **Description**: Digital healthcare data transmission and telemedicine technology
- **Alt Text**: "Digital healthcare data transmission and telemedicine technology"
- **Dimensions**: 800x600px

#### Electronic Processing
- **Source**: `https://images.unsplash.com/photo-1451187580459-43490279c0fa?w=800&h=600&fit=crop&q=80`
- **Description**: Healthcare data processing and electronic medical records system
- **Alt Text**: "Healthcare data processing and electronic medical records system"
- **Dimensions**: 800x600px

## Image Optimization Features

### Performance
- **Lazy Loading**: All images except logo use `loading="lazy"` attribute
- **Responsive Sizing**: Images are sized appropriately for their containers
- **CDN Delivery**: Images served from Unsplash CDN for fast loading
- **Quality Balance**: 80% quality provides good balance between file size and visual quality

### Accessibility
- **Alt Text**: All images include descriptive alt text for screen readers
- **Semantic HTML**: Images use proper `<img>` tags with semantic markup

### Styling
- **Border Radius**: 15px rounded corners for modern look
- **Neumorphism Shadows**: Images have soft shadows matching design system
- **Hover Effects**: Subtle scale and shadow enhancement on hover
- **Responsive**: Images adapt to mobile screens with adjusted min-heights

## Customization

To replace images with your own:

1. **Host Images**: Upload images to Firebase Storage or your preferred CDN
2. **Update URLs**: Replace Unsplash URLs in HTML files with your image URLs
3. **Maintain Format**: Keep the same `alt` attributes and `loading` attributes
4. **Optimize**: Ensure images are optimized (compressed, proper dimensions)

## Image Requirements

For best results, use images that are:
- **Minimum Resolution**: 800x600px for content images, 100x100px for logo
- **Format**: JPG or WebP for photos, PNG for logos with transparency
- **File Size**: Optimized to under 200KB per image
- **Aspect Ratio**: Maintain 4:3 or 16:9 ratios for consistency
- **Content**: Professional, healthcare-related imagery

## License

All images from Unsplash are free to use under the Unsplash License:
- Free for commercial and non-commercial use
- No attribution required (though appreciated)
- Can modify, copy, and distribute

For more information: https://unsplash.com/license

