from PIL import Image, ImageDraw, ImageFont
import os

# Create images directory structure
base_path = 'src/main/resources/static/images'
categories = {
    'tv': {
        'color': '#0066CC',
        'emoji': '📺',
        'products': [
            'Samsung 4K Smart TV 55"',
            'LG OLED TV 65"',
            'Sony Bravia 4K 50"',
            'Mi LED TV 43"',
            'Panasonic 4K UHD TV 55"',
            'TCL 4K Smart TV 55"'
        ]
    },
    'tshirt': {
        'color': '#28A745',
        'emoji': '👕',
        'products': [
            'Premium Cotton T-Shirt',
            'Trendy Graphic T-Shirt',
            'Casual Stripe T-Shirt',
            'Fashion Print T-Shirt',
            'Classic Solid T-Shirt',
            'Premium Branded T-Shirt'
        ]
    },
    'sofa': {
        'color': '#8B4513',
        'emoji': '🛋️',
        'products': [
            'Modern L-Shaped Sofa',
            'Luxury Leather Sofa',
            'Comfortable 3-Seater Sofa',
            'Contemporary Sofa Set',
            'Fabric Sofa with Storage',
            'Premium Reclining Sofa'
        ]
    },
    'jeans': {
        'color': '#1C1C2E',
        'emoji': '👖',
        'products': [
            'Slim Fit Blue Jeans',
            'Premium Denim Dark Jeans',
            'Classic Straight Cut Jeans',
            'Skinny Fit Black Jeans',
            'Distressed Blue Jeans',
            'Stretch Comfort Jeans'
        ]
    }
}

def hex_to_rgb(hex_color):
    hex_color = hex_color.lstrip('#')
    return tuple(int(hex_color[i:i+2], 16) for i in (0, 2, 4))

# Create images for each category and product
for category, data in categories.items():
    category_path = os.path.join(base_path, category)
    os.makedirs(category_path, exist_ok=True)
    
    color = hex_to_rgb(data['color'])
    
    for idx, product_name in enumerate(data['products'], 1):
        # Create image
        img = Image.new('RGB', (400, 500), color=color)
        draw = ImageDraw.Draw(img)
        
        # Add emoji
        try:
            # Try to use a default font, fall back to default if not available
            font = ImageFont.load_default()
        except:
            font = ImageFont.load_default()
        
        # Draw emoji in center
        emoji = data['emoji']
        draw.text((200, 200), emoji, fill='white', font=font, anchor='mm')
        
        # Draw product number
        draw.text((200, 350), f"Product {idx}", fill='white', font=font, anchor='mm')
        
        # Save image
        image_path = os.path.join(category_path, f'{idx}.jpg')
        img.save(image_path, 'JPEG', quality=90)
        print(f"✓ Created {image_path}")

print("\n✅ All product images generated successfully!")
print(f"Images saved in: {base_path}/")
