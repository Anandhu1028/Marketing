---
description: How to push the project to GitHub
---

# Push Digital Marketing Site to GitHub

Follow these steps to push your digital marketing site to GitHub:

## Prerequisites
- Git installed on your system
- GitHub account created
- GitHub repository created (can be done via GitHub website)

## Steps

### 1. Initialize Git Repository (if not already done)
```bash
git init
```

### 2. Add All Files to Git
```bash
git add .
```

### 3. Create Initial Commit
```bash
git commit -m "Initial commit: Digital marketing site with chatbot functionality"
```

### 4. Create a New Repository on GitHub
- Go to https://github.com/new
- Enter a repository name (e.g., "digital-marketing-site")
- Choose public or private
- Do NOT initialize with README, .gitignore, or license (since you already have files)
- Click "Create repository"

### 5. Add GitHub Remote
Replace `YOUR_USERNAME` and `YOUR_REPO_NAME` with your actual GitHub username and repository name:
```bash
git remote add origin https://github.com/YOUR_USERNAME/YOUR_REPO_NAME.git
```

### 6. Rename Branch to Main (GitHub's default)
```bash
git branch -M main
```

### 7. Push to GitHub
```bash
git push -u origin main
```

## Important Notes

### Files to Exclude
Your `.gitignore` file should already exclude:
- `node_modules/` - Dependencies (will be installed via npm)
- `.env` - Environment variables (sensitive data)
- `dist/` - Build output (generated files)

### Environment Variables
- Never commit `.env` files with sensitive data
- Use `.env.example` as a template for others
- Document required environment variables in README

### Future Updates
After the initial push, use these commands to update:
```bash
git add .
git commit -m "Description of changes"
git push
```

## Troubleshooting

### Authentication Issues
If you encounter authentication errors:
1. Use a Personal Access Token (PAT) instead of password
2. Generate PAT at: https://github.com/settings/tokens
3. Use PAT as password when prompted

### Large Files
If you have large files (>100MB):
- Consider using Git LFS (Large File Storage)
- Or add them to `.gitignore` and document separately
