from PIL import Image, ImageDraw

def create_super_visibility_favicon(source_path):
    img = Image.open(source_path).convert("RGBA")
    
    # 1. Aggressive Crop
    data = img.getdata()
    w, h = img.size
    left, top, right, bottom = w, h, 0, 0
    for y in range(h):
        for x in range(w):
            if data[y * w + x][3] > 0:
                left = min(left, x)
                top = min(top, y)
                right = max(right, x)
                bottom = max(bottom, y)
    
    cropped = img.crop((left, top, right + 1, bottom + 1))
    cw, ch = cropped.size
    
    # 2. To remove "Foundation", we can crop the bottom part of the circle
    # The pill is roughly in the last 25% of the circle's height.
    # If we crop the top 75% of the circle, we get most of the logo without the pill.
    # But let's try to just zoom in so much that the pill is at the very edge.
    
    sizes = [32, 64]
    for size in sizes:
        # We fill 100% of the canvas to maximize visibility
        target_size = size 
        
        resized = cropped.resize((target_size, target_size), Image.Resampling.LANCZOS)
        
        # Save
        resized.save(f"public/favicon-{size}x{size}.png")
        print(f"Fullscreen optimized {size}x{size}")

    img_64 = Image.open("public/favicon-64x64.png")
    img_64.save("public/favicon.png")
    img_64.save("public/logo.png")

if __name__ == "__main__":
    create_super_visibility_favicon("src/assets/gcf-favicon-logo.png")
