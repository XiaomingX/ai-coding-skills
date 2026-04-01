#!/usr/bin/env node

const fs = require('fs');
const path = require('path');
const os = require('os');

const HOME_DIR = os.homedir();
const CWD = process.cwd();

// Configuration for supported tools
const TOOLS = {
    antigravity: {
        name: 'Antigravity',
        globalPath: path.join(HOME_DIR, '.gemini', 'antigravity', 'skills'),
        localPath: path.join(CWD, '.gemini', 'skills'),
        type: 'dir'
    },
    opencode: {
        name: 'OpenCode',
        globalPath: path.join(HOME_DIR, '.config', 'opencode', 'skills'),
        localPath: path.join(CWD, '.opencode', 'skills'),
        type: 'dir'
    },
    codex: {
        name: 'Codex',
        globalPath: path.join(HOME_DIR, '.codex', 'skills'),
        localPath: path.join(CWD, '.codex', 'skills'),
        type: 'dir'
    },
    roocode: {
        name: 'Roo Code',
        globalPath: path.join(HOME_DIR, '.roo', 'rules'),
        localPath: path.join(CWD, '.roo', 'rules'),
        type: 'dir'
    },
    claude: {
        name: 'Claude Code',
        globalPath: path.join(HOME_DIR, '.claude', 'CLAUDE.md'),
        localPath: path.join(CWD, 'CLAUDE.md'),
        type: 'file'
    },
    trae: {
        name: 'Trae',
        localPath: path.join(CWD, '.trae', 'project_rules.md'),
        type: 'file'
    }
};

/**
 * Copy directory recursively
 */
function copyDir(src, dest) {
    if (!fs.existsSync(dest)) {
        fs.mkdirSync(dest, { recursive: true });
    }
    const entries = fs.readdirSync(src, { withFileTypes: true });
    for (const entry of entries) {
        const srcPath = path.join(src, entry.name);
        const destPath = path.join(dest, entry.name);
        if (entry.isDirectory()) {
            copyDir(srcPath, destPath);
        } else {
            fs.copyFileSync(srcPath, destPath);
        }
    }
}

/**
 * Concatenate skill files into a single markdown file
 */
function concatenateSkills(srcDir, destFile) {
    const skillFolders = fs.readdirSync(srcDir, { withFileTypes: true })
        .filter(d => d.isDirectory());
    
    let combinedContent = '# AI Coding Skills\n\n';
    
    for (const folder of skillFolders) {
        const skillFilePath = path.join(srcDir, folder.name, 'SKILL.md');
        if (fs.existsSync(skillFilePath)) {
            const content = fs.readFileSync(skillFilePath, 'utf8');
            combinedContent += `## Skill: ${folder.name}\n\n${content}\n\n---\n\n`;
        }
    }

    const destDir = path.dirname(destFile);
    if (!fs.existsSync(destDir)) {
        fs.mkdirSync(destDir, { recursive: true });
    }

    // If file exists, we might want to append or wrap in markers
    if (fs.existsSync(destFile)) {
        let existing = fs.readFileSync(destFile, 'utf8');
        const startMarker = '<!-- SKILLS START -->';
        const endMarker = '<!-- SKILLS END -->';
        
        if (existing.includes(startMarker)) {
            const regex = new RegExp(`${startMarker}[\\s\\S]*?${endMarker}`, 'g');
            existing = existing.replace(regex, `${startMarker}\n\n${combinedContent}\n\n${endMarker}`);
        } else {
            existing += `\n\n${startMarker}\n\n${combinedContent}\n\n${endMarker}\n`;
        }
        fs.writeFileSync(destFile, existing);
    } else {
        const startMarker = '<!-- SKILLS START -->';
        const endMarker = '<!-- SKILLS END -->';
        fs.writeFileSync(destFile, `${startMarker}\n\n${combinedContent}\n\n${endMarker}\n`);
    }
}

async function main() {
    const args = process.argv.slice(2);
    const specificTool = args.includes('--tool') ? args[args.indexOf('--tool') + 1] : null;
    const isGlobal = !args.includes('--local');

    const sourceSkillsDir = path.join(__dirname, 'skills');
    if (!fs.existsSync(sourceSkillsDir)) {
        console.error('Error: Source skills directory not found.');
        process.exit(1);
    }

    console.log(`Installing skills in ${isGlobal ? 'Global' : 'Local'} mode...`);

    let installedCount = 0;

    for (const [key, config] of Object.entries(TOOLS)) {
        if (specificTool && key !== specificTool) continue;

        const target = isGlobal ? config.globalPath : config.localPath;
        if (!target) continue;

        // Skip if global directory doesn't exist and we're not Antigravity (default)
        if (isGlobal && !fs.existsSync(path.dirname(target)) && key !== 'antigravity') {
            continue;
        }

        try {
            if (config.type === 'dir') {
                copyDir(sourceSkillsDir, target);
                console.log(`[PASS] Installed to ${config.name}: ${target}`);
            } else {
                concatenateSkills(sourceSkillsDir, target);
                console.log(`[PASS] Updated ${config.name} rules: ${target}`);
            }
            installedCount++;
        } catch (error) {
            console.error(`[FAIL] Failed to install for ${config.name}:`, error.message);
        }
    }

    if (installedCount === 0) {
        console.log('No tools detected for installation. Try using --local to install in the current directory.');
    } else {
        console.log(`Done! Installed skills for ${installedCount} tool(s).`);
    }
}

main();
