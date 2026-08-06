import os
import math
import cv2
import numpy as np
from PIL import Image, ImageDraw, ImageFont

# Video Specs
WIDTH = 1280
HEIGHT = 720
FPS = 30
DURATION_SEC = 75  # 1 minute 15 seconds (75 seconds)
TOTAL_FRAMES = FPS * DURATION_SEC

# Output File
OUTPUT_FILE = "video.mp4"

# Color Palette (Dark Glassmorphic Theme)
BG_COLOR = (9, 13, 22)         # #090d16
CARD_BG = (19, 28, 46)         # #131c2e
BORDER_COLOR = (51, 65, 85)    # #334155
PRIMARY_COLOR = (99, 102, 241)  # #6366f1 (Indigo)
SECONDARY_COLOR = (217, 70, 239) # #d946ef (Pink/Purple)
EMERALD_COLOR = (16, 185, 129) # #10b981 (Green)
GOLD_COLOR = (245, 158, 11)   # #f59e0b (Gold)
TEXT_WHITE = (248, 250, 252)   # #f8fafc
TEXT_LIGHT = (148, 163, 184)   # #94a3b8

# Helper to draw rounded rectangle
def draw_rounded_rectangle(draw, xy, radius, fill, outline=None, width=1):
    draw.rounded_rectangle(xy, radius=radius, fill=fill, outline=outline, width=width)

# Helper to get font
def get_font(size, bold=False):
    try:
        font_name = "arialbd.ttf" if bold else "arial.ttf"
        return ImageFont.truetype(font_name, size)
    except:
        return ImageFont.load_default()

def render_frame(frame_idx):
    t = frame_idx / FPS  # Current time in seconds

    # Create PIL Image
    img = Image.new("RGB", (WIDTH, HEIGHT), color=BG_COLOR)
    draw = ImageDraw.Draw(img)

    # Dynamic Background Gradient Glows
    glow_x = int(WIDTH/2 + math.sin(t * 0.8) * 150)
    glow_y = int(HEIGHT/2 + math.cos(t * 0.8) * 100)
    
    # Background Grid lines
    for x in range(0, WIDTH, 80):
        draw.line([(x, 0), (x, HEIGHT)], fill=(18, 26, 42), width=1)
    for y in range(0, HEIGHT, 80):
        draw.line([(0, y), (WIDTH, y)], fill=(18, 26, 42), width=1)

    # ========================================================
    # SCENE 1: Welcome & Brand Intro (0s to 12s)
    # ========================================================
    if t < 12:
        alpha = min(1.0, t / 1.5) if t < 10.5 else max(0.0, (12 - t) / 1.5)
        
        # Logo Mark Circle
        logo_radius = 45 + int(math.sin(t * 3) * 3)
        draw.ellipse([(WIDTH/2 - logo_radius, 140 - logo_radius), (WIDTH/2 + logo_radius, 140 + logo_radius)], fill=PRIMARY_COLOR)
        font_logo = get_font(48, bold=True)
        draw.text((WIDTH/2 - 16, 114), "S", fill=(255, 255, 255), font=font_logo)

        # Title
        font_title = get_font(52, bold=True)
        font_sub = get_font(24, bold=False)
        font_badge = get_font(14, bold=True)

        draw_rounded_rectangle(draw, (WIDTH/2 - 140, 210, WIDTH/2 + 140, 242), radius=16, fill=(99, 102, 241, 40), outline=PRIMARY_COLOR)
        draw.text((WIDTH/2 - 110, 218), "SKILLNESTRA DEMO", fill=PRIMARY_COLOR, font=font_badge)

        draw.text((WIDTH/2 - 270, 260), "More Than A Platform.", fill=TEXT_WHITE, font=font_title)
        draw.text((WIDTH/2 - 250, 325), "A Learning Movement.", fill=SECONDARY_COLOR, font=font_title)

        draw.text((WIDTH/2 - 340, 410), "The Student-to-Student Skill Exchange Platform", fill=TEXT_LIGHT, font=font_sub)

        # 3 Feature Pills
        draw_rounded_rectangle(draw, (WIDTH/2 - 380, 480, WIDTH/2 - 140, 540), radius=16, fill=CARD_BG, outline=BORDER_COLOR)
        draw.text((WIDTH/2 - 355, 500), "🤝 Learn & Teach", fill=TEXT_WHITE, font=get_font(18, bold=True))

        draw_rounded_rectangle(draw, (WIDTH/2 - 120, 480, WIDTH/2 + 120, 540), radius=16, fill=CARD_BG, outline=BORDER_COLOR)
        draw.text((WIDTH/2 - 95, 500), "🪙 10,000 SkillCoins", fill=GOLD_COLOR, font=get_font(18, bold=True))

        draw_rounded_rectangle(draw, (WIDTH/2 + 140, 480, WIDTH/2 + 380, 540), radius=16, fill=CARD_BG, outline=BORDER_COLOR)
        draw.text((WIDTH/2 + 165, 500), "🚀 Top Internships", fill=EMERALD_COLOR, font=get_font(18, bold=True))

    # ========================================================
    # SCENE 2: Registration & 10,000 SkillCoins Bonus (12s to 27s)
    # ========================================================
    elif t < 27:
        st = t - 12
        font_step = get_font(14, bold=True)
        font_title = get_font(38, bold=True)
        font_sub = get_font(18, bold=False)

        draw_rounded_rectangle(draw, (80, 50, 260, 82), radius=16, fill=(99, 102, 241, 50), outline=PRIMARY_COLOR)
        draw.text((100, 58), "STEP 1: REGISTRATION", fill=PRIMARY_COLOR, font=font_step)

        draw.text((80, 95), "Successful Registration Reward", fill=TEXT_WHITE, font=font_title)
        draw.text((80, 145), "Every student receives 10,000 SkillCoins instantly upon creating a profile!", fill=TEXT_LIGHT, font=font_sub)

        # Profile Card Simulation
        draw_rounded_rectangle(draw, (120, 210, 540, 620), radius=24, fill=CARD_BG, outline=BORDER_COLOR, width=2)
        draw.ellipse([(160, 240), (220, 300)], fill=PRIMARY_COLOR)
        draw.text((180, 252), "RV", fill=(255, 255, 255), font=get_font(24, bold=True))
        
        draw.text((240, 248), "Rahul Verma", fill=TEXT_WHITE, font=get_font(22, bold=True))
        draw.text((240, 278), "IIT Delhi • Computer Science", fill=TEXT_LIGHT, font=get_font(14))

        draw.line([(150, 320), (510, 320)], fill=BORDER_COLOR, width=1)

        draw.text((160, 340), "Skills Known:", fill=TEXT_LIGHT, font=get_font(14, bold=True))
        draw_rounded_rectangle(draw, (160, 365, 260, 395), radius=12, fill=(99, 102, 241, 40), outline=PRIMARY_COLOR)
        draw.text((175, 373), "Python", fill=PRIMARY_COLOR, font=get_font(13, bold=True))
        
        draw_rounded_rectangle(draw, (270, 365, 390, 395), radius=12, fill=(99, 102, 241, 40), outline=PRIMARY_COLOR)
        draw.text((285, 373), "UI/UX Design", fill=PRIMARY_COLOR, font=get_font(13, bold=True))

        draw.text((160, 420), "Skills Wanted:", fill=TEXT_LIGHT, font=get_font(14, bold=True))
        draw_rounded_rectangle(draw, (160, 445, 250, 475), radius=12, fill=(217, 70, 239, 40), outline=SECONDARY_COLOR)
        draw.text((175, 453), "React", fill=SECONDARY_COLOR, font=get_font(13, bold=True))
        
        draw_rounded_rectangle(draw, (260, 445, 350, 475), radius=12, fill=(217, 70, 239, 40), outline=SECONDARY_COLOR)
        draw.text((275, 453), "Node.js", fill=SECONDARY_COLOR, font=get_font(13, bold=True))

        # Reward Modal Callout
        progress = min(1.0, max(0.0, (st - 2.0) / 2.0))
        coin_count = int(progress * 10000)

        modal_y = int(240 - (1.0 - math.pow(1 - min(1.0, st/1.5), 3)) * 20)
        draw_rounded_rectangle(draw, (580, 210, 1160, 620), radius=24, fill=(16, 28, 46), outline=GOLD_COLOR, width=3)
        
        draw.ellipse([(830, 250), (910, 330)], fill=GOLD_COLOR)
        draw.text((857, 270), "🪙", fill=(255, 255, 255), font=get_font(36))

        draw.text((710, 350), "WELCOME BONUS ADDED!", fill=GOLD_COLOR, font=get_font(26, bold=True))
        draw.text((720, 400), f"+{coin_count:,} SkillCoins", fill=TEXT_WHITE, font=get_font(42, bold=True))

        draw.text((640, 480), "Use your coins to book 1-on-1 sessions", fill=TEXT_LIGHT, font=get_font(18))
        draw.text((680, 515), "with expert student mentors worldwide!", fill=TEXT_LIGHT, font=get_font(18))

    # ========================================================
    # SCENE 3: Spend SkillCoins to Learn (27s to 43s)
    # ========================================================
    elif t < 43:
        st = t - 27
        font_step = get_font(14, bold=True)
        font_title = get_font(38, bold=True)
        font_sub = get_font(18, bold=False)

        draw_rounded_rectangle(draw, (80, 50, 290, 82), radius=16, fill=(217, 70, 239, 50), outline=SECONDARY_COLOR)
        draw.text((100, 58), "STEP 2: SPEND COINS TO LEARN", fill=SECONDARY_COLOR, font=font_step)

        draw.text((80, 95), "Spend SkillCoins to Learn Any Skill", fill=TEXT_WHITE, font=font_title)
        draw.text((80, 145), "Connect 1-on-1 with peer mentors. -100 SkillCoins per 1-hour session.", fill=TEXT_LIGHT, font=font_sub)

        # Video Call Session Graphic
        draw_rounded_rectangle(draw, (120, 210, 800, 620), radius=24, fill=CARD_BG, outline=BORDER_COLOR, width=2)
        
        # Mentor Video Feed
        draw_rounded_rectangle(draw, (140, 230, 780, 550), radius=16, fill=(15, 23, 42), outline=PRIMARY_COLOR, width=2)
        draw.ellipse([(420, 320), (500, 400)], fill=PRIMARY_COLOR)
        draw.text((448, 342), "AS", fill=TEXT_WHITE, font=get_font(28, bold=True))
        draw.text((370, 420), "Ananya Sharma (Mentor)", fill=TEXT_WHITE, font=get_font(18, bold=True))
        draw.text((385, 450), "Teaching: React & UI Architecture", fill=SECONDARY_COLOR, font=get_font(15))

        # Status badge
        draw_rounded_rectangle(draw, (160, 250, 320, 285), radius=12, fill=(16, 185, 129, 40), outline=EMERALD_COLOR)
        draw.text((180, 258), "🔴 LIVE SESSION", fill=EMERALD_COLOR, font=get_font(13, bold=True))

        # Coin Deduction Callout Box
        draw_rounded_rectangle(draw, (840, 250, 1160, 580), radius=24, fill=(24, 15, 36), outline=SECONDARY_COLOR, width=2)
        draw.text((880, 280), "Session Summary", fill=TEXT_WHITE, font=get_font(22, bold=True))
        draw.line([(870, 320), (1130, 320)], fill=BORDER_COLOR, width=1)

        draw.text((880, 340), "Duration: 1 Hour", fill=TEXT_LIGHT, font=get_font(16))
        draw.text((880, 380), "Topic: React State & Hooks", fill=TEXT_LIGHT, font=get_font(16))
        
        draw_rounded_rectangle(draw, (870, 430, 1130, 510), radius=16, fill=(239, 68, 68, 30), outline=(239, 68, 68))
        draw.text((910, 452), "-100 SkillCoins", fill=(248, 113, 113), font=get_font(26, bold=True))

        rem_coins = 10000 - 100
        draw.text((880, 530), f"Remaining Balance: {rem_coins:,} 🪙", fill=GOLD_COLOR, font=get_font(15, bold=True))

    # ========================================================
    # SCENE 4: Gain SkillCoins When You Teach (43s to 58s)
    # ========================================================
    elif t < 58:
        st = t - 43
        font_step = get_font(14, bold=True)
        font_title = get_font(38, bold=True)
        font_sub = get_font(18, bold=False)

        draw_rounded_rectangle(draw, (80, 50, 300, 82), radius=16, fill=(16, 185, 129, 50), outline=EMERALD_COLOR)
        draw.text((100, 58), "STEP 3: GAIN COINS WHEN YOU TEACH", fill=EMERALD_COLOR, font=font_step)

        draw.text((80, 95), "Teach Your Skills & Earn Coins Back", fill=TEXT_WHITE, font=font_title)
        draw.text((80, 145), "Share your expertise with fellow students. +100 SkillCoins earned per hour!", fill=TEXT_LIGHT, font=font_sub)

        # Teaching Graphic Card
        draw_rounded_rectangle(draw, (120, 210, 700, 620), radius=24, fill=CARD_BG, outline=BORDER_COLOR, width=2)
        draw.text((160, 250), "Your Mentorship Profile", fill=TEXT_WHITE, font=get_font(22, bold=True))
        
        draw_rounded_rectangle(draw, (160, 300, 660, 420), radius=16, fill=(15, 23, 42), outline=EMERALD_COLOR)
        draw.text((190, 325), "Python Algorithms & Data Structures", fill=TEXT_WHITE, font=get_font(20, bold=True))
        draw.text((190, 365), "⭐ 4.9 Student Rating • 24 Sessions Completed", fill=GOLD_COLOR, font=get_font(14))

        draw_rounded_rectangle(draw, (160, 450, 660, 570), radius=16, fill=(15, 23, 42), outline=PRIMARY_COLOR)
        draw.text((190, 475), "UI/UX Design Systems in Figma", fill=TEXT_WHITE, font=get_font(20, bold=True))
        draw.text((190, 515), "⭐ 5.0 Student Rating • 18 Sessions Completed", fill=GOLD_COLOR, font=get_font(14))

        # Coin Earned Notification Box
        draw_rounded_rectangle(draw, (740, 230, 1160, 580), radius=24, fill=(16, 32, 28), outline=EMERALD_COLOR, width=2)
        draw.ellipse([(910, 270), (990, 350)], fill=EMERALD_COLOR)
        draw.text((937, 290), "🎉", fill=TEXT_WHITE, font=get_font(36))

        draw.text((810, 370), "SESSION COMPLETED!", fill=EMERALD_COLOR, font=get_font(24, bold=True))
        draw.text((815, 420), "+100 SkillCoins Earned", fill=TEXT_WHITE, font=get_font(26, bold=True))

        new_coins = 9900 + 100
        draw.text((820, 490), f"Updated Balance: {new_coins:,} SkillCoins 🪙", fill=GOLD_COLOR, font=get_font(16, bold=True))

    # ========================================================
    # SCENE 5: Unlock Internships & Call to Action (58s to 75s)
    # ========================================================
    else:
        st = t - 58
        font_step = get_font(14, bold=True)
        font_title = get_font(42, bold=True)
        font_sub = get_font(18, bold=False)

        draw_rounded_rectangle(draw, (WIDTH/2 - 140, 70, WIDTH/2 + 140, 102), radius=16, fill=(99, 102, 241, 50), outline=PRIMARY_COLOR)
        draw.text((WIDTH/2 - 110, 78), "UNLOCK YOUR CAREER", fill=PRIMARY_COLOR, font=font_step)

        draw.text((WIDTH/2 - 340, 120), "Land Top Company Internships", fill=TEXT_WHITE, font=font_title)
        draw.text((WIDTH/2 - 330, 175), "Build real skills on SkillNestra & get hired by leading tech teams!", fill=TEXT_LIGHT, font=font_sub)

        # Company Badges Row
        companies = [("Google", (66, 133, 244)), ("Microsoft", (0, 164, 239)), ("Meta", (0, 100, 224)), ("Amazon", (255, 153, 0)), ("Adobe", (255, 0, 0))]
        for i, (comp, comp_color) in enumerate(companies):
            cx = 160 + i * 205
            draw_rounded_rectangle(draw, (cx, 230, cx + 180, 350), radius=18, fill=CARD_BG, outline=BORDER_COLOR)
            draw_rounded_rectangle(draw, (cx + 20, 250, cx + 160, 300), radius=12, fill=comp_color)
            draw.text((cx + 35, 262), comp, fill=(255, 255, 255), font=get_font(18, bold=True))
            draw.text((cx + 35, 315), "Active Hiring", fill=EMERALD_COLOR, font=get_font(13, bold=True))

        # CTA Callout Card
        draw_rounded_rectangle(draw, (WIDTH/2 - 380, 400, WIDTH/2 + 380, 640), radius=28, fill=(19, 28, 46), outline=PRIMARY_COLOR, width=2)
        
        draw.text((WIDTH/2 - 260, 435), "Ready to Start Skill Exchanging?", fill=TEXT_WHITE, font=get_font(30, bold=True))
        draw.text((WIDTH/2 - 250, 480), "Get 10,000 SkillCoins Bonus On Free Registration", fill=GOLD_COLOR, font=get_font(20, bold=True))

        # CTA Button
        draw_rounded_rectangle(draw, (WIDTH/2 - 220, 540, WIDTH/2 + 220, 610), radius=20, fill=PRIMARY_COLOR)
        draw.text((WIDTH/2 - 170, 562), "Start Learning at SkillNestra →", fill=(255, 255, 255), font=get_font(20, bold=True))

    # Convert PIL Image to OpenCV Frame (BGR)
    frame = cv2.cvtColor(np.array(img), cv2.COLOR_RGB2BGR)
    return frame

def generate_mp4_video():
    print(f"Starting video generation: {WIDTH}x{HEIGHT} at {FPS} FPS ({DURATION_SEC} seconds)...")
    
    fourcc = cv2.VideoWriter_fourcc(*'mp4v')
    out = cv2.VideoWriter(OUTPUT_FILE, fourcc, FPS, (WIDTH, HEIGHT))

    if not out.isOpened():
        print("Error: Could not open VideoWriter.")
        return False

    for idx in range(TOTAL_FRAMES):
        frame = render_frame(idx)
        out.write(frame)

        if idx % 150 == 0 or idx == TOTAL_FRAMES - 1:
            pct = (idx + 1) / TOTAL_FRAMES * 100
            print(f"Rendering frame {idx + 1}/{TOTAL_FRAMES} ({pct:.1f}%)...")

    out.release()
    print(f"Successfully generated {OUTPUT_FILE}! File size: {os.path.getsize(OUTPUT_FILE)} bytes.")
    return True

if __name__ == "__main__":
    generate_mp4_video()
