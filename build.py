"""Build the static GitHub Pages portfolio with python3 build.py."""
from html import escape
from pathlib import Path

ROOT = Path(__file__).resolve().parent
GITHUB = 'https://github.com/pcs-2114'
LINKEDIN = 'https://www.linkedin.com/in/pavulurishekhar2114/'
EMAIL = 'pchandrashekhar21@gmail.com'
RESUME = 'assets/resume.pdf'

# Original icon paths shared across pages.
icons = {
    'down': 'M12 3v17m-7-7 7 7 7-7',
    'up': 'M12 21V4m-7 7 7-7 7 7',
    'back': 'M21 12H3m7-7-7 7 7 7',
    'out': 'M5 19 19 5M5 5h14v14',
    'download': 'M12 3v12m-5-5 5 5 5-5M4 15v5h16v-5',
    'menu': 'M3 8h18M3 16h18',
    'close': 'M5 5l14 14M5 19 19 5',
    'plus': 'M4 12h16M12 4v16',
    'sun': 'M17 12a5 5 0 1 1-10 0 5 5 0 1 1 10 0ZM12 1v2m0 18v2M1 12h2m18 0h2M4 4l1.5 1.5m13 13L20 20M4 20l1.5-1.5m13-13L20 4',
    'moon': 'M20.6 14A9 9 0 0 1 10 3.4 9 9 0 1 0 20.6 14ZM17 3v5m-2.5-2.5h5M21 9v2m-1-1h2',
    'pause': 'M8 5v14M16 5v14',
    'play': 'M7 4l12 8-12 8Z',
}

def icon(key):
    return f'<svg class="icon {key}" aria-hidden="true" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="{icons[key]}"/></svg>'

def page(path, title, description, body):
    home = path == 'index.html'
    prefix = '../' if '/' in path else ''
    base = '' if home else prefix + 'index.html'
    links = ''.join(f'<a href="{base}#{item.lower()}">{item}</a>' for item in
                    ('About','Experience','Projects','Skills','Contact'))
    text = f'''<!doctype html>
<html lang="en">
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width, initial-scale=1">
  <title>{escape(title)} | Chandra Shekhar Pavuluri</title>
  <meta name="description" content="{escape(description)}">
  <link rel="icon" href="{prefix}assets/favicon.svg">
  <script src="{prefix}js/theme.js"></script>
  <link rel="stylesheet" href="{prefix}css/style.css">
  <script src="{prefix}js/main.js" defer></script>
</head>
<body id="top">
  <a href="#main" class="skip">Skip to content</a>
  <header>
    <div class="wrap bar">
      <a class="wordmark" aria-label="Chandra Shekhar Pavuluri, home" href="{base}#top">CSP<span>.</span></a>
      <button class="menu" aria-expanded="false" aria-controls="nav" aria-label="Navigation">{icon('menu')}{icon('close')}</button>
      <nav aria-label="Main" id="nav">{links}</nav>
      <button class="theme" role="switch" aria-label="Northern Lights" aria-checked="false" hidden>
        <span class="track">{icon('sun')}{icon('moon')}</span>
        <span class="theme-name">Northern Lights</span>
      </button>
      <a class="button resume" href="{prefix}{RESUME}" download="Chandra_Shekhar_Pavuluri_Resume.pdf">Résumé {icon('download')}</a>
    </div>
  </header>
  <main id="main">{body}</main>
  <footer><div class="wrap">
    <span>© Chandra Shekhar Pavuluri</span>
    <a href="{prefix}credits.html">Credits</a><a href="#top">Back to top {icon('up')}</a>
  </div></footer>
</body>
</html>
'''
    dest = ROOT / path
    dest.parent.mkdir(exist_ok=True)
    dest.write_text(text, encoding='utf-8')

jobs = [
    ('Arizona State University','Energy Data Engineer','Dec 2025 – Dec 2026',
     'I replaced a manual spreadsheet workflow with a Python pipeline that brought readings from about 250 meters into SQL Server and Power BI. That cut manual reporting effort by 90%.',
     'I also automated bill processing for two utilities and built dashboards to compare energy use, cost and peak demand.'),
    ('Exusia','Data Engineer Consultant','Apr 2023 – Jan 2025',
     'I profiled data across four banking domains for a South African bank preparing to move to Azure. I mapped each source to the new warehouse.',
     'I consolidated data from four or more systems and wrote automated reconciliation checks in Python and SQL.'),
    ('Accenture','Data Engineer Analyst','Jul 2021 – Apr 2023',
     'I migrated warehouses to Azure using Databricks and PySpark. Automated data quality tests cut production defects by 40%.',
     'I added the tests to Azure DevOps pipelines and built REST APIs for a Snowflake platform used by at least eight client organizations.'),
    ('MAQ Software','Software Engineer','Jul 2020 – Jul 2021',
     'I helped build an Azure platform that processed about 50,000 support tickets a day so Microsoft teams could track urgent requests and customer satisfaction.',
     'I led a team of four in migrating legacy cubes to a Power BI model with more than 100 million rows. We cut refresh latency by 35%.'),
    ('MAQ Software','Software Intern','Jan 2020 – Jul 2020',
     'I tuned SQL Server queries and views using partitioning, caching and parallel processing.',
     'I investigated failed jobs and fixed edge cases in incremental data loads.'),
]

def career_stop(key, job, internship=None):
    org, role, dates, summary, detail = job
    earlier = ''
    if internship:
        _, intern_role, period, first, second = internship
        earlier = f'<h4>{intern_role} · {period}</h4><p>{first} {second}</p>'
    return f'''<div class="stop" id="job-{key}">
      <div><h3>{org}</h3><div class="role">{role}</div><div class="dates">{dates}</div></div>
      <div><p>{summary}</p>
        <details><summary>More about {key} {icon('plus')}</summary><p>{detail}</p>{earlier}</details>
      </div>
    </div>'''

def choices(items, label, group):
    return f'<div class="{group}" role="group" aria-label="{label}" hidden>' + ''.join(
        f'<button type="button" aria-controls="{target}">{name}</button>'
        for target, name in items
    ) + '</div>'

projects = [
    ('apps','Play Store app insights','Data engineering','Segwise_assignment',
     'How many free games have a rating above four stars? A PySpark job turns app listings into counts by category, price and rating.',
     'PySpark · Python · CSV',
     'I grouped numeric fields into bands and counted apps across twelve attributes. The job exports combinations and counts to a CSV so analysts can explore a segment without scanning all the listings again.'),
    ('scanner','Job Board Scanner','Search automation','job-board-scanner',
     'Search company career pages, score openings against a role and save a shortlist in Excel.',
     'Python · REST APIs · Excel',
     'The scanner identifies each employer’s hiring platform and reads public postings. It compares titles, checks for keywords and collects details like location, salary and sponsorship when employers publish them.'),
    ('road','RoadLens','Computer vision','roadlens-damage-model',
     'A compact object detector that spots cracks and potholes in dashcam images.',
     'YOLO26n · TensorFlow Lite',
     'I trained and exported a model for on-device inference. It reached 0.533 mAP at an intersection-over-union threshold of 0.50 on the validation set. The repository includes a Python prediction tool, the training notebook and the model weights.'),
    ('agents','Agent Firm','AI engineering','agent-firm',
     'A team of software agents takes a ticket from planning through testing and review, with human approval at key steps.',
     'Python · LangGraph · Ollama',
     'Each ticket gets its own Git worktree. Automated checks cover tests, linting and secrets before review. The workflow pauses for a person to approve the design and again before merging.'),
    ('voice','Hands-free coding','Voice interfaces','voice-agent-claude-code',
     'A desktop voice agent listens for a wake word, transcribes a request for Claude Code and reads the answer aloud.',
     'Python · openWakeWord · Whisper',
     'Wake-word detection, speech recognition and text-to-speech run on the desktop. Claude Code can run commands, so the actual agent stays on a private machine. This page has no microphone or command access.'),
    ('clusters','Customer segmentation','Data science','Data-Mining',
     'A data mining study comparing classification models for e-commerce customer segmentation.',
     'Python · Machine learning · Colab',
     'The notebooks separate model training from the comparison of classification accuracy. The repository also contains the saved models for the study.'),
]

def card(project):
    slug, title, area, repo, intro, tech, _ = project
    return f'''<article><a href="projects/{slug}.html">
      <img src="assets/{slug}.svg" alt="" loading="lazy" width="480" height="274">
      <small>{area}</small><h3>{title} {icon("out")}</h3>
      <p>{intro}</p></a></article>'''

demos = {
    'apps': '''
      <h2>Explore app listings</h2>
      <p>This simulation uses 12 fictional apps. Filter by price or rating and see how the counts change by genre.</p>
      <form class="fields">
        <label>Price<select name="price"><option>All prices</option><option>Free</option><option>Paid</option></select></label>
        <label>Rating<select name="rating"><option value="0">All ratings</option><option value="4">Above 4 stars</option><option value="4.5">Above 4.5 stars</option></select></label>
      </form>
      <div id="app-counts" role="status"></div>''',
    'scanner': '''
      <h2>Try the match score</h2>
      <p>Choose the skills you want in a data engineer role. These fictional jobs have identical title scores. The title contributes 75 points and your selected skills account for the other 25.</p>
      <fieldset><legend>Desired skills</legend>
      <label><input type="checkbox" value="SQL" checked> SQL</label>
      <label><input type="checkbox" value="Python" checked> Python</label>
      <label><input type="checkbox" value="Azure"> Azure</label>
      <label><input type="checkbox" value="AWS"> AWS</label></fieldset>
      <div id="matches" role="status"></div>''',
    'agents': '''
      <h2>Replay an example ticket</h2>
      <p>Follow Agent Firm’s saved test case for an email validator. This replay runs without calling any agents.</p>
      <div class="step" role="status"></div>
      <div class="actions"><button class="button outline" id="previous">Previous</button><button class="button" id="next">Next step</button></div>''',
    'voice': '''
      <h2>When does listening stop?</h2>
      <p>Simulate a pause after speech without using a microphone. A gap of about 1.2 seconds ends the recording. Shorter gaps let the speaker continue.</p>
      <label class="slider">Pause after speaking, in seconds<input type="range" min="0" max="2" step="0.1" value="0.8" id="pause"></label>
      <output for="pause" role="status"></output>''',
}

intro = 'I spent five years building data platforms in industry. At Arizona State University, I built pipelines that turn utility bills into energy reports.'
hero = f'''
  <section id="about">
    <div class="night-sky" aria-hidden="true"></div>
    <div class="wrap hero">
      <button class="sky-motion" type="button" aria-label="Pause snowfall and aurora" hidden>
        {icon('pause')}{icon('play')}
      </button>
      <div class="copy">
        <div class="eyebrow">Data Engineer</div>
        <h1>Chandra Shekhar<br>Pavuluri<span>.</span></h1>
        <p>{intro}</p>
        <div class="actions">
          <a class="button" href="#projects">Explore projects {icon('down')}</a>
          <a class="button outline" href="#contact">Get in touch {icon('out')}</a>
        </div>
      </div>
      <div class="portrait">
        <svg class="sunburst" viewBox="0 0 100 100" aria-hidden="true"><path d="M50 2v96M2 50h96M26 8l48 84M8 26l84 48M26 92 74 8M8 74l84-48" stroke="currentColor" stroke-width="6"/></svg>
        <div class="frame"><img src="assets/chandra.jpg" alt="Chandra Shekhar Pavuluri at Hole-in-the-Rock in Arizona" width="1200" height="1600" fetchpriority="high"></div>
      </div>
    </div>
  </section>
'''

# Keep both MAQ roles together at the first stop.
stops = [('MAQ', jobs[3]), ('Accenture', jobs[2]), ('Exusia', jobs[1]), ('ASU', jobs[0])]
experience = f'''
  <section id="experience" aria-label="Experience">
    <div class="wrap journey" data-switcher="job-ASU">
      <div class="trail">
        <svg viewBox="0 0 800 50" preserveAspectRatio="none" aria-hidden="true">
          <path d="M0 18Q40 35 100 35C200 35 200 13 300 13S400 35 500 35 600 13 700 13Q750 13 800 29"/>
        </svg>
        {choices([('job-' + name,name) for name,job in stops], 'Career by employer', 'route')}
      </div>
      {''.join(career_stop(name,job,jobs[4] if name=='MAQ' else None) for name,job in stops)}
    </div>
  </section>
'''

ticket_demo = f'''
  <h2>Support ticket count</h2>
  <p>Add a duplicate ticket, then turn on “Check duplicates” to see how the count changes.</p>
  <div class="flow">
    <div><strong>8</strong>Input rows</div><i><b></b></i>
    <div><strong>0</strong>Removed</div><i><b></b></i>
    <div><strong>8</strong>Reported</div>
  </div>
  <div class="ticket-status" role="status"></div>
  <div class="lab-actions">
    <button role="switch" aria-checked="false" id="check-ids">Check duplicates</button>
    <button id="duplicate" class="button">Add duplicate {icon('plus')}</button>
    <button id="reset" disabled>Reset</button>
  </div>'''

examples = {'tickets': 'Ticket count', 'apps': 'App insights', 'scanner': 'Job matching',
            'agents': 'Agent replay', 'voice': 'Voice timing'}

def lab_panel(key):
    if key == 'tickets':
        content = ticket_demo
        link = ''
    else:
        content = demos[key]
        link = f'<a class="text-link" href="projects/{key}.html">Project details {icon("out")}</a>'
    return f'<div class="experiment" id="{key}">{content}{link}</div>'

lab = f'''
    <div class="lab" data-switcher="tickets">
      <div class="lab-head"><h3><span aria-hidden="true">&gt;_</span> Data Lab</h3><span>Simulations &amp; replay</span></div>
      <div class="bench">
        {choices(examples.items(),'Choose a demo','experiments')}
        {''.join(map(lab_panel, examples))}
      </div>
    </div>'''
work = f'''
  <section class="section" id="projects"><div class="wrap">
    <div class="section-head"><h2>Projects<span>.</span></h2><a href="{GITHUB}?tab=repositories">All repositories {icon('out')}</a></div>
{lab}
    <div class="cards">{''.join(map(card,projects))}</div>
  </div></section>
'''
skills = '''
  <section class="section" id="skills"><div class="wrap split">
    <h2>Skills<span>.</span></h2>
    <dl>
      <dt>Data engineering</dt><dd>Python, SQL, PySpark, Apache Spark, Delta Lake, dimensional modeling, data quality</dd>
      <dt>Cloud platforms</dt><dd>Azure Data Factory, Azure Data Lake, Databricks, Microsoft Fabric, AWS, Snowflake</dd>
      <dt>Analytics</dt><dd>Power BI, Tableau, SQL Server, Pandas, NumPy</dd>
      <dt>Delivery</dt><dd>Git, Azure DevOps, Docker, pytest, REST APIs</dd>
    </dl>
  </div></section>
  <section class="section" id="education"><div class="wrap split">
    <h2>Education<span>.</span></h2>
    <dl>
      <dt>Arizona State University</dt><dd>MS in Data Science, Analytics and Engineering · 2025–2026</dd>
      <dt>IIIT Kalyani</dt><dd>BTech in Computer Science and Engineering · 2016–2020</dd>
      <dt id="certifications">Certifications</dt>
      <dd>AWS Certified Solutions Architect – Associate<br>AWS Certified AI Practitioner<br>Microsoft Certified Fabric Data Engineer Associate<br>Microsoft Certified Azure Data Fundamentals</dd>
    </dl>
  </div></section>
'''
contact = f'''
  <section class="section" id="contact"><div class="wrap split">
    <h2>Get in touch<span>.</span></h2>
    <div><p>I’m open to data engineering roles across the US. I’m also interested in forward deployed engineering, data science and research.</p>
    <a class="email" href="mailto:{EMAIL}">{EMAIL} {icon("out")}</a>
    <div class="social"><a href="{GITHUB}">GitHub {icon("out")}</a><a href="{LINKEDIN}">LinkedIn {icon("out")}</a>
    <a href="{RESUME}">Résumé {icon('out')}</a></div></div>
  </div></section>
'''
page('index.html', 'Data Engineer', 'Chandra Shekhar Pavuluri, data engineer. ' + intro,
     hero + experience + work + skills + contact)

for slug, title, area, repo, intro, tech, detail in projects:
    demo = f'<section class="demo" id="{slug}">{demos[slug]}</section>' if slug in demos else ''
    body = f'''
    <div class="wrap case">
      <a class="text-link" href="../index.html#projects">{icon('back')} All projects</a>
      <div class="case-intro">
        <div><div class="eyebrow">{area}</div>
        <h1>{title}<span>.</span></h1>
        <p>{intro}</p><p>{detail}</p>
        <p class="tools">{tech}</p>
        <a class="button" href="{GITHUB}/{repo}">View on GitHub {icon('out')}</a></div>
        <img class="detail-art" src="../assets/{slug}.svg" width="480" height="274" alt="">
      </div>
{demo}
    </div>'''
    page(f'projects/{slug}.html',title,intro,body)

page('credits.html','Credits','Asset sources, font licenses and demo information.',f'''
    <div class="wrap case credits">
      <a class="text-link" href="index.html">{icon('back')} Home</a>
      <h1>Credits<span>.</span></h1>
      <h2>Typography</h2>
      <p>The site hosts two Latin web fonts from Google Fonts under the SIL Open Font License 1.1.</p>
      <ul><li><a href="https://github.com/productiontype/Newsreader">Newsreader</a> © 2020 The Newsreader Project Authors · <a href="assets/fonts/newsreader-OFL.txt">License</a></li>
      <li><a href="https://github.com/googlefonts/dm-fonts">DM Sans</a> © 2014 The DM Sans Project Authors · <a href="assets/fonts/dmsans-OFL.txt">License</a></li></ul>
      <h2>Photo and illustrations</h2>
      <p>Portrait and résumé provided by Chandra Shekhar Pavuluri for this portfolio. The project illustrations, icons, desert landscape, aurora, snowfall and mountain scenery are original to this site.</p>
      <h2>Projects and data</h2>
      <p>The interactive examples use original browser code. The support tickets, app listings and jobs are fictional. The voice example simulates a pause, and the Agent Firm replay summarizes the project’s test fixtures. No university records are used.</p>
      <p>RoadLens model weights are separately licensed under AGPL-3.0 and remain in the <a href="{GITHUB}/roadlens-damage-model">RoadLens repository</a>.</p>
    </div>''')
