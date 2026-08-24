import json, os

def imgs(folder, count):
    return [f"assets/images/{folder}/{folder}_{i:02d}.jpg" for i in range(1, count + 1)]

projects = []

# ---------------- Featured campaigns ----------------
projects.append({
    "slug": "almadina-carnival",
    "title": "Al Madina 16th Anniversary Carnival",
    "featured": True,
    "category": "flyers",
    "tag": "26-Page Catalog",
    "description": "A 26-page multi-category promotional catalog for Al Madina Hypermarket's anniversary campaign — electronics, fashion, groceries, beauty and home essentials, built for print and digital distribution across 69 outlets.",
    "tools": ["InDesign", "Photoshop", "JSX Script"],
    "stats": [{"value": "26", "label": "Pages"}, {"value": "69", "label": "Outlets"}, {"value": "8+", "label": "Categories"}],
    "cover": "assets/images/almadina/almadina_01.jpg",
    "gallery": imgs("almadina", 26),
    "video": None
})

projects.append({
    "slug": "hypermarket-weekly",
    "title": "Hypermarket Weekly Flyer Design",
    "featured": True,
    "category": "flyers",
    "tag": "Weekly Series",
    "description": "An ongoing weekly promotional flyer series balancing bold offer callouts with clean product photography — built for fast turnaround while keeping brand identity consistent issue to issue.",
    "tools": ["InDesign", "Photoshop"],
    "stats": [{"value": "11", "label": "Pages / Issue"}, {"value": "52", "label": "Issues / Year"}, {"value": "A3/A4", "label": "Print Formats"}],
    "cover": "assets/images/hyper/hyper_01.jpg",
    "gallery": imgs("hyper", 11),
    "video": None
})

projects.append({
    "slug": "mango-market-weekly",
    "title": "Mango Market Weekly Promotional Flyer",
    "featured": True,
    "category": "flyers",
    "tag": "Spin & Win Campaign",
    "description": "A full-format multi-page flyer covering household, grocery and fresh produce categories — paired with a playful Spin & Win promotional mechanic layered on top of structured pricing grids.",
    "tools": ["InDesign", "Photoshop"],
    "stats": [{"value": "4", "label": "Pages"}, {"value": "3", "label": "Categories"}, {"value": "1", "label": "Game Mechanic"}],
    "cover": "assets/images/mango/mango_01.jpg",
    "gallery": imgs("mango", 4),
    "video": None
})

# ---------------- Selected work: images ----------------
image_items = [
    ("3d-theme", "Explore the Unexpected — 3D Flyer Theme", "flyers", "3D Type", ["Photoshop", "Illustrator"], "assets/images/3d_theme.jpg", None),
    ("electronics-deals", "Electronics Deals", "flyers", "2-Page Flyer", ["InDesign", "Photoshop"], None, "electronics"),
    ("electronic-deals", "Electronic Deals", "flyers", "Single Flyer", ["InDesign", "Photoshop"], "assets/images/electronic_deals.jpg", None),
    ("cool-fresh-deals", "Cool and Fresh Deals", "flyers", "Single Flyer", ["InDesign", "Photoshop"], "assets/images/cool_fresh_deals.jpg", None),
    ("garments-deals", "Garments Deals", "flyers", "2-Page Flyer", ["InDesign", "Photoshop"], None, "garments"),
    ("ramadan-socks", "Ramadan Offer — Socks", "flyers", "Single Flyer", ["InDesign", "Photoshop"], "assets/images/ramadan_socks.jpg", None),
    ("id-card", "Employee ID Card Design", "branding", "Print", ["Illustrator", "Photoshop"], "assets/images/id_card.jpg", None),
    ("uniform-tshirt", "Uniform T-Shirt Design", "branding", "Apparel", ["Illustrator"], None, "uniform"),
    ("social-media", "Social Media — Multi-Client Campaigns", "digital", "Social", ["Photoshop", "Illustrator"], None, "social"),
    ("website-tourism", "Website Design — Tourism", "digital", "Web", ["WordPress"], "assets/images/website_tourism.jpg", None),
    ("website-page", "Website Page Design", "digital", "Web", ["WordPress"], "assets/images/website_page.jpg", None),
]

GALLERY_COUNTS = {"electronics": 2, "garments": 2, "uniform": 2, "social": 4}

for slug, title, cat, meta, tools, single_img, gal_folder in image_items:
    if gal_folder:
        gallery = imgs(gal_folder, GALLERY_COUNTS[gal_folder])
        cover = gallery[0]
    else:
        gallery = [single_img]
        cover = single_img
    projects.append({
        "slug": slug,
        "title": title,
        "featured": False,
        "category": cat,
        "tag": meta,
        "description": "",
        "tools": tools,
        "stats": [],
        "cover": cover,
        "gallery": gallery,
        "video": None
    })

# ---------------- Selected work: videos ----------------
video_items = [
    ("eid-mubarak-2025", "Eid Mubarak 2025", ["After Effects", "Premiere Pro"], "0:52", "poster_eid.jpg", "eid_mubarak.mp4", None),
    ("onam-offer", "Onam Offer — Central Hypermarket", ["After Effects", "Premiere Pro"], "0:35", "poster_onam.jpg", "onam_offer.mp4", None),
    ("christmas-2024", "Christmas 2024", ["After Effects", "Premiere Pro"], "0:21", "poster_christmas.jpg", "christmas_video.mp4", None),
    ("central-logo-reveal", "Central Hypermarket — Logo Reveal", ["After Effects"], "0:05", "poster_central_logo.jpg", "central_logo.mp4", None),
]

for slug, title, tools, dur, poster, video_file, youtube_id in video_items:
    projects.append({
        "slug": slug,
        "title": title,
        "featured": False,
        "category": "video",
        "tag": "LED / Story" if slug != "central-logo-reveal" else "Motion",
        "description": "",
        "tools": tools,
        "stats": [],
        "cover": f"assets/images/{poster}",
        "gallery": [],
        "video": {
            "duration": dur,
            "youtube_id": youtube_id,
            "file": f"assets/videos/{video_file}" if video_file else None
        }
    })

# Ramadan Suhoor - still only (source clip unavailable)
projects.append({
    "slug": "ramadan-suhoor",
    "title": "Ramadan Suhoor Party Invitation",
    "featured": False,
    "category": "video",
    "tag": "LED / Story",
    "description": "",
    "tools": ["After Effects", "Premiere Pro"],
    "stats": [],
    "cover": "assets/images/ramadan_suhoor.jpg",
    "gallery": ["assets/images/ramadan_suhoor.jpg"],
    "video": None
})

data = {
    "profile": {
        "name": "Sijo Poulose",
        "role": "Creative Designer · Retail",
        "photo": "assets/images/profile_photo.png",
        "phone": "+971 56 895 3769",
        "email": "sijocp6@gmail.com",
        "behance": "https://www.behance.net/sijocp",
        "location": "Dubai Industrial City, UAE",
        "status": "Available — 1 Month Notice"
    },
    "projects": projects
}

os.makedirs("/home/claude/site/content", exist_ok=True)
with open("/home/claude/site/content/projects.json", "w") as f:
    json.dump(data, f, indent=2, ensure_ascii=False)

print("Projects written:", len(projects))
print("Featured:", sum(1 for p in projects if p["featured"]))
