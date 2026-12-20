const btn_clear = document.getElementById("btn_clear");
const btn_convert = document.getElementById("btn_convert");
const btn_tool = document.getElementById("jsonandyaml");
const btn_convertor = document.getElementById("convert");
const btn_AI = document.getElementById("ai");
const btn_home = document.getElementById("home");
const btn_mcu = document.getElementById("mcu_net");
const btn_token = document.getElementById("btn_token");

const ai_output = document.getElementById("ai_output");
const user_ai = document.getElementById("user_ai");

const container = document.getElementById("container");
const container2 = document.getElementById("container2");
const container3 = document.getElementById("container3");

const scrollBox = document.getElementById("scrollBox");
const buttons = document.getElementById("buttons");
const homeButtons = document.getElementById("home-buttons");
const homeTitle = document.getElementById("homeTitle");

// JSON/YAML elements

const input = document.getElementById("user_input");
const output = document.getElementById("YAML_input");

// MCU Net elements

const mcu = document.getElementById("mcu-list");
const CLI_output = document.getElementById("CLI_output");
const exitCLI = document.getElementById("exit");
const networkOutput = document.getElementById("output");

// Application state

let currentMode = "home";
let networkMode = "home";
let currentDevice = null;

let socket = null;
const serverAddress = "ws://localhost:3000";


// Page rendering

function renderPage() {

    if (currentMode === "home") {
        container.style.display = "none";
        container2.style.display = "none";
        container3.style.display = "none";
        buttons.style.display = "none";
        homeButtons.style.display = "flex";
        homeTitle.style.display = "block";
        btn_home.style.display = "none";
        btn_token.style.display = "none";
        scrollBox.style.display = "none";
    }

    else if (currentMode === "JSONandYAML") {
        container.style.display = "flex";
        container2.style.display = "none";
        container3.style.display = "none";
        buttons.style.display = "flex";
        homeButtons.style.display = "none";
        homeTitle.style.display = "none";
        btn_home.style.display = "inline-block";
        btn_token.style.display = "none";
        scrollBox.style.display = "none";
    }

    else if (currentMode === "AI") {
        container.style.display = "none";
        container2.style.display = "flex";
        container3.style.display = "none";
        buttons.style.display = "none";
        homeButtons.style.display = "none";
        homeTitle.style.display = "none";
        btn_home.style.display = "inline-block";
        btn_token.style.display = "inline-block";
        scrollBox.style.display = "none";
    }

    else if (currentMode === "guide") {
        container.style.display = "none";
        container2.style.display = "none";
        container3.style.display = "none";
        buttons.style.display = "none";
        homeButtons.style.display = "none";
        homeTitle.style.display = "block";
        btn_home.style.display = "inline-block";
        btn_token.style.display = "none";
        scrollBox.style.display = "block";
    }

    else if (currentMode === "network") {
        container.style.display = "none";
        container2.style.display = "none";
        container3.style.display = "flex";
        buttons.style.display = "none";
        homeButtons.style.display = "none";
        homeTitle.style.display = "none";
        btn_home.style.display = "inline-block";
        btn_token.style.display = "none";
        scrollBox.style.display = "none";

        if (networkMode === "home") {
            mcu.style.display = "flex";
            CLI_output.style.display = "none";
        }

        else if (networkMode === "serial") {
            mcu.style.display = "none";
            CLI_output.style.display = "block";
        }
    }
}


// Navigation

function YAMLChange() {
    currentMode = "JSONandYAML";
    renderPage();
}

function AIChange() {
    currentMode = "AI";
    renderPage();
}

function networkChange() {
    currentMode = "network";
    networkMode = "home";
    currentDevice = null;

    connectSocket();
    renderPage();
}

function goHome() {
    currentMode = "home";
    networkMode = "home";
    currentDevice = null;

    renderPage();
}


// JSON/YAML processing

function fixYAML(text) {
    try {
        const obj = jsyaml.load(text);
        const fixed = jsyaml.dump(obj);

        return {
            success: true,
            output: fixed
        };

    } catch (err) {
        return {
            success: false,
            output: "Invalid YAML:\n" + err.message
        };
    }
}

function clear() {
    input.value = "";
    output.value = "";
}


// Token analysis

function estimateTokens(text) {
    if (!text.trim()) return 0;

    return Math.ceil(text.length / 4);
}

function analyzeText(text) {
    const words = text.trim()
        ? text.trim().split(/\s+/).length
        : 0;

    const chars = text.length;
    const tokens = estimateTokens(text);
    const cost = (tokens / 1000) * 0.002;

    let warning = "";

    if (tokens > 3000)
        warning = "⚠️ Very large prompt";

    else if (tokens < 20)
        warning = "⚠️ Very small input";

    return `Prompt Analysis

    Words: ${words}
    Characters: ${chars}

    Estimated Tokens: ${tokens}
    Estimated Cost: ~$${cost.toFixed(4)}
    Example Rate: $0.002 per 1,000 tokens

    ${warning}`;
}


// MCU Net WebSocket communication

function connectSocket() {

    if (socket && (
        socket.readyState === WebSocket.OPEN ||
        socket.readyState === WebSocket.CONNECTING
    )) {
        return;
    }

    socket = new WebSocket(serverAddress);

    socket.onopen = () => {
        console.log("Connected to MCU Net server");
        networkOutput.value += "Server connected.\n";
    };

    socket.onclose = () => {
        console.log("Disconnected from MCU Net server");
        networkOutput.value += "Server disconnected.\n";
    };

    socket.onerror = () => {
        networkOutput.value += "WebSocket connection error.\n";
    };

    socket.onmessage = (event) => {

        if (currentMode !== "network" ||
            networkMode !== "serial" ||
            !currentDevice) {
            return;
        }

        const data = event.data.toString();
        const device = data.split(":")[0].trim().toLowerCase();

        if (device === currentDevice) {
            networkOutput.value += "MCU: " + data + "\n";

            networkOutput.scrollTop =
                networkOutput.scrollHeight;
        }
    };
}


// MCU Net device selection

function serialData() {

    networkOutput.value =
        "Monitoring " + currentDevice + "...\n";

    if (socket && socket.readyState === WebSocket.OPEN) {
        networkOutput.value += "Server connected.\n";
    }

    else if (socket &&
             socket.readyState === WebSocket.CONNECTING) {
        networkOutput.value += "Connecting to server...\n";
    }

    else {
        networkOutput.value += "Server disconnected.\n";
    }
}

function changeTab(event) {

    if (networkMode === "home") {

        const selectedButton = event.target.closest("button");

        if (!selectedButton) return;

        currentDevice = selectedButton.id;
        networkMode = "serial";

        connectSocket();
        serialData();
        renderPage();
    }

    else if (networkMode === "serial") {
        networkMode = "home";
        currentDevice = null;

        renderPage();
    }
}


// Event listeners

btn_tool.addEventListener("click", YAMLChange);
btn_home.addEventListener("click", goHome);
btn_mcu.addEventListener("click", networkChange);
btn_AI.addEventListener("click", AIChange);
btn_clear.addEventListener("click", clear);

mcu.addEventListener("click", changeTab);
exitCLI.addEventListener("click", changeTab);


btn_convert.onclick = () => {

    const text = input.value;

    try {
        let obj;

        if (text.trim().startsWith("{") ||
            text.trim().startsWith("[")) {

            obj = JSON.parse(text);
        }

        else {
            obj = jsyaml.load(text);
        }

        const fixed = jsyaml.dump(obj);
        output.value = fixed;

    } catch (err) {
        output.value = "Invalid YAML/JSON:\n" + err.message;
    }
};


btn_token.onclick = () => {
    const text = user_ai.value;
    ai_output.value = analyzeText(text);
};


btn_convertor.onclick = () => {
    currentMode = "guide";
    renderPage();
};


// Initialise application

renderPage();
