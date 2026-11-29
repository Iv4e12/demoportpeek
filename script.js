
const output = document.getElementById("terminal-output");
const form = document.getElementById("terminal-form");
const input = document.getElementById("command-input");

const history = [];
let historyIndex = 0;
let screen = "menu";

function print(text = "") {
    const line = document.createElement("p");
    line.textContent = text;
    output.appendChild(line);
}

function showMenu() {
    screen = "menu";
    print("");
    print("  PortPeek v1.0");
    print("  Linux Inspection Toolkit");
    print("");
    print("  1. Network Inspector");
    print("  2. USB Inspector");
    print("  3. System Information");
    print("  4. Storage Inspector");
    print("  5. Exit");
    print("");
    print("  Select an option:");
}

function showSystem() {
    screen = "module";
    print("");
    print("  === SYSTEM INFORMATION ===");
    print("  DEMO DATA — simulated environment");
    print("");
    print("  Operating System: Fedora Linux (sample)");
    print("  Architecture: x86_64 (sample)");
    print("  Hostname: portpeek-demo");
    print("  Python Version: 3.x (sample)");
    print("  CPU Cores: 4 (sample)");
    print("  Total RAM: 4 GB (sample)");
    print("  Available RAM: 2.1 GB (sample)");
    print("");
    print("  Type 'back' to return to the main menu.");
}

function showUSB() {
    screen = "module";
    print("");
    print("  === USB INSPECTOR ===");
    print("  DEMO DATA — simulated USB devices");
    print("");
    print("  Devices detected: 3");
    print("");
    print("  [1] USB Keyboard");
    print("      Bus: 001  Device: 003");
    print("      Vendor ID: 046D  Product ID: C31C");
    print("");
    print("  [2] USB Optical Mouse");
    print("      Bus: 001  Device: 004");
    print("      Vendor ID: 046D  Product ID: C077");
    print("");
    print("  [3] USB Flash Drive");
    print("      Bus: 002  Device: 002");
    print("      Vendor ID: 0781  Product ID: 5567");
    print("");
    print("  Type 'back' to return to the main menu.");
}

function showStorage() {
    screen = "module";
    print("");
    print("  === STORAGE INSPECTOR ===");
    print("  DEMO DATA — simulated storage devices");
    print("");
    print("  NAME       SIZE    TYPE   MOUNTPOINT");
    print("  nvme0n1    256G    disk   -");
    print("  ├─nvme0n1p1  600M  part   /boot/efi");
    print("  └─nvme0n1p2 255G  part   /");
    print("");
    print("  FILESYSTEM  SIZE  USED  AVAIL  USE%  MOUNT");
    print("  /dev/root   255G   92G   163G   36%   /");
    print("");
    print("  Type 'back' to return to the main menu.");
}

function handleCommand(command) {
    const value = command.trim().toLowerCase();

    if (!value) return;

    print("  Select an option: " + command);

    if (screen === "menu") {
        switch (value) {
            case "1":
                print("");
                print("  Network Inspector is locked in this web demo.");
                print("  Use the full PortPeek application for network inspection.");
                break;
            case "2":
                showUSB();
                break;
            case "3":
                showSystem();
                break;
            case "4":
                showStorage();
                break;
            case "5":
                print("");
                print("  Demo session ended.");
                print("  Refresh the page to restart.");
                input.disabled = true;
                break;
            case "help":
                print("  Enter a menu number from 1 to 5.");
                break;
            default:
                print("  Invalid option. Enter a number from 1 to 5.");
        }
    } else {
        if (value === "back") {
            showMenu();
        } else if (value === "help") {
            print("  Available command: back");
        } else {
            print("  Unknown command. Type 'back' to return.");
        }
    }
}

form.addEventListener("submit", event => {
    event.preventDefault();

    const command = input.value;
    if (!command.trim()) return;

    history.push(command);
    historyIndex = history.length;

    handleCommand(command);
    input.value = "";

    output.scrollTop = output.scrollHeight;
});

input.addEventListener("keydown", event => {
    if (event.key === "ArrowUp") {
        event.preventDefault();
        if (historyIndex > 0) {
            historyIndex--;
            input.value = history[historyIndex];
        }
    }

    if (event.key === "ArrowDown") {
        event.preventDefault();
        if (historyIndex < history.length - 1) {
            historyIndex++;
            input.value = history[historyIndex];
        } else {
            historyIndex = history.length;
            input.value = "";
        }
    }
});

showMenu();
input.focus();
