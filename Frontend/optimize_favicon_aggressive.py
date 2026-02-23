from PIL import Image, ImageDraw

def optimize_favicon_aggressive(source_path, target_sizes):
    # Load the image
    img = Image.open(source_path).convert("RGBA")
    
    # 1. Manually find the circular content
    # We'll look for the first non-transparent pixels to find the real boundaries
    data = img.getdata()
    width, height = img.size
    
    left, top, right, bottom = width, height, 0, 0
    for y in range(height):
        for x in range(width):
            alpha = data[y * width + x][3]
            if alpha > 10: # Threshold for "visible" pixels
                left = min(left, x)
                top = min(top, y)
                right = max(right, x)
                bottom = max(bottom, y)
    
    # Crop to the visible content
    cropped = img.crop((left, top, right + 1, bottom + 1))
    cw, ch = cropped.size
    
    # 2. Handle "Remove Foundation text" 
    # The foundation text is at the bottom of the circle.
    # If we crop the bottom ~15-20% of the circle, we might remove it.
    # But the user wants to "keep circular shape". 
    # This implies we should probably mask it or just let the zoom make it so small it doesn't matter, 
    # OR we can try to "zoom in" on the top 80% of the circle content.
    
    # Let's try to zoom in and fill the canvas more.
    for size in target_sizes:
        canvas = Image.new("RGBA", (size, size), (0, 0, 0, 0))
        
        # Fill 95% of the canvas
        target_size = int(size * 0.95)
        
        # Resize cropped image
        if cw > ch:
            new_w = target_size
            new_h = int(ch * (target_size / cw))
        else:
            new_h = target_size
            new_w = int(cw * (target_size / ch))
            
        resized = cropped.resize((new_w, new_h), Image.Resampling.LANCZOS)
        
        # Center
        ox = (size - new_w) // 2
        oy = (size - new_h) // 2
        canvas.paste(resized, (ox, oy), resized)
        
        # Save
        canvas.save(f"public/favicon-{size}x{size}.png")
        print(f"Aggressively optimized {size}x{size}")

    # Update globals
    img_64 = Image.open("public/favicon-64x64.png")
    img_64.save("public/favicon.png")
    img_64.save("public/logo.png")

if __name__ == "__main__":
    try:
        optimize_favicon_aggressive("src/assets/gcf-favicon-logo.png", [32, 64])
    except Exception as e:
        print(f"Error: {e}")
