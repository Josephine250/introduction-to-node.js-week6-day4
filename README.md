# Week 6 Day 5 Classwork

## 1. Anatomy quiz (Week 5 package.json)
- name: the project's name
- private: prevents publishing to npm by accident
- type: "module" allows import and export
- scripts: dev starts the app, build prepares it for release
- vite (devDependency): runs and builds the project
- tailwindcss (devDependency): provides styling classes
- @tailwindcss/vite (devDependency): connects Tailwind to Vite

They are devDependencies because they are tools for developing and building.

## 2. Semver drills
- ^1.2.3 allows 1.2.3, 1.2.9, 1.3.0, 1.9.9
- ~1.2.3 allows 1.2.3, 1.2.9
- 1.2.3 allows 1.2.3
- >=1.3.0 allows 1.3.0, 1.9.9, 2.0.0

## 3. Package evaluation
I would choose dayjs for a small app because it is very small.
date-fns is also good because I can import only what I need.
moment is larger and in maintenance mode.
Intl.DateTimeFormat can replace them for displaying dates, but not for date calculations.

## 5. Audit
npm outdated:
npm audit:
