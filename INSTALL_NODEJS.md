# Installing Node.js on Windows 11

Your system doesn't have Node.js installed, which is required to run this Next.js portfolio project.

## Installation Steps

### Option 1: Official Node.js Installer (Recommended)

1. **Download Node.js:**
   - Visit: https://nodejs.org/
   - Download the **LTS (Long Term Support)** version for Windows
   - The installer is typically named something like `node-v20.x.x-x64.msi`

2. **Run the Installer:**
   - Double-click the downloaded `.msi` file
   - Follow the installation wizard
   - **Important:** Make sure "Add to PATH" is checked during installation
   - Accept the default installation location (usually `C:\Program Files\nodejs\`)

3. **Verify Installation:**
   - Open a **new** PowerShell window (important: must be new)
   - Run: `node --version`
   - Run: `npm --version`
   - Both should display version numbers

### Option 2: Using Winget (Windows Package Manager)

If you have Windows 11 with winget installed:

```powershell
winget install OpenJS.NodeJS.LTS
```

Then restart your terminal.

### Option 3: Using Chocolatey

If you have Chocolatey installed:

```powershell
choco install nodejs-lts
```

Then restart your terminal.

## After Installation

Once Node.js is installed:

1. **Close and reopen your terminal** (this is crucial!)
2. Navigate to the project directory:
   ```powershell
   cd C:\Users\NarendraReddyBareddy\Desktop\narendra-portfolio
   ```
3. Install project dependencies:
   ```powershell
   npm install
   ```
4. Start the development server:
   ```powershell
   npm run dev
   ```
5. Open your browser to: http://localhost:3000

## Troubleshooting

### "npm is not recognized" after installation
- **Solution:** Close ALL terminal windows and open a new one
- The PATH environment variable is only updated for new terminal sessions

### Permission Issues
- Run PowerShell as Administrator if you encounter permission errors during installation

### Which Version to Install?
- Install the **LTS (Long Term Support)** version
- As of 2026, Node.js 20.x or 22.x LTS are recommended
- Avoid the "Current" version unless you need cutting-edge features

## Recommended: Node Version Manager (Optional)

For managing multiple Node.js versions, consider installing **nvm-windows**:
- Download from: https://github.com/coreybutler/nvm-windows/releases
- Allows easy switching between Node.js versions

## Next Steps

After installing Node.js and running `npm install`, refer to:
- `SETUP.md` - Project setup instructions
- `README.md` - Project overview and features
- `DEPLOYMENT.md` - Deployment instructions