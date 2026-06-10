import express from "express";
import { execFile } from "child_process";
import path from "path";

const router = express.Router();

const exePath = 'C:\\Program Files (x86)\\Suprema\\BioMini\\bin\\Biomini_DemoVBNET.exe';

// API route to launch the EXE
router.get("/launch-biomini", (req, res) => {
    execFile(exePath, (error, stdout, stderr) => {
        if (error) {
            console.error(`Error launching app: ${error.message}`);
            return res.status(500).json({ success: false, message: error.message });
        }
        res.json({ success: true, message: "Biomini app launched successfully" });
    });
});

export default router;
