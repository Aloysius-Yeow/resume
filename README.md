# Aloysius Yeow Yee Jian: Resume and Portfolio Website

This repository contains the source files for the personal resume and portfolio website of Aloysius Yeow Yee Jian, a Year 2 student in the Diploma in Computing (Cybersecurity Specialisation) at Nanyang Polytechnic, Singapore.

Live site: https://aloysius-yeow.github.io/resume/

## Purpose

The website presents my education, work experience, skills, training, leadership activities and academic project work for recruiters and internship coordinators.

## Contents

- `index.html`: generated page (do not hand-edit; built from `content.json` and `template.html`)
- `content.json`: all editable text — About, Education, Experience, Skills, Project, Leadership, Courses, Awards and Contact
- `template.html`: page layout and metadata placeholders
- `site-builder.js` / `build.js`: renderer and CLI that generate `index.html` from `content.json`
- `styles.css`: styling, including dark and light themes and glass surfaces
- `script.js`: mobile navigation, theme preference, detail pop-ups and the contact form
- `profile.jpg`: profile photo
- `Resume.docx.pdf`: downloadable resume

## Editing content

Edit `content.json` and run `node build.js` to regenerate `index.html`, or use the private `resume-cms` admin dashboard, which commits both files together. The design lives in `styles.css`, `script.js` and `template.html`, so content edits cannot break the layout.

## Deployment

The website is hosted using GitHub Pages. Link as follows: https://aloysius-yeow.github.io/resume/

## Content notes

- The Web Development Project is an academic group project completed at Nanyang Polytechnic. It is presented as coursework, not professional experience.
- The skills listed reflect coursework, training and project exposure.
- The credentials listed are completed courses, a training badge and a participation certificate. They are not professional certifications.

## Privacy

- The contact form opens a prefilled email draft in the visitor's email application. The website does not send, collect or store messages.
- Fonts are loaded from Google Fonts, a third-party service.
- The website is publicly accessible and shows my email address, LinkedIn profile, GitHub profile and credential identifiers.

## Contact

LinkedIn: https://www.linkedin.com/in/aloysius-yeow-a73w/

GitHub: https://github.com/Alloylovessteel

## Copyright

© 2026 Aloysius Yeow Yee Jian. All rights reserved.
