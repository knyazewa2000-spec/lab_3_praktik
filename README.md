* {
    margin: 0;
    padding: 0;
    box-sizing: border-box;
}

body {
    font-family: Arial, sans-serif;
    background: linear-gradient(135deg, #dce7ff, #eee4ff);
    min-height: 100vh;
    display: flex;
    justify-content: center;
    align-items: center;
    padding: 20px;
    color: #283451;
}

.container {
    background: white;
    width: 100%;
    max-width: 450px;
    padding: 30px;
    border-radius: 15px;
    box-shadow: 0 5px 20px rgba(0, 0, 0, 0.1);
}

h1 {
    text-align: center;
    margin-bottom: 25px;
}

.form-group {
    margin-bottom: 18px;
}

label {
    display: block;
    margin-bottom: 7px;
    font-weight: bold;
}

input[type="text"],
input[type="email"],
input[type="tel"],
input[type="password"] {
    width: 100%;
    padding: 12px;
    border: 2px solid #d5dbea;
    border-radius: 7px;
    font-size: 15px;
    outline: none;
    transition: 0.2s;
}

input:focus {
    border-color: #7188e8;
}

.input--success {
    border-color: #35a66b !important;
}

.input--error {
    border-color: #e05252 !important;
}

.error-message {
    display: none;
    color: #e05252;
    font-size: 13px;
    margin-top: 5px;
}

.checkbox-group {
    margin-bottom: 20px;
}

.checkbox-group label {
    display: flex;
    align-items: center;
    gap: 8px;
    font-weight: normal;
}

.checkbox-group input {
    width: 16px;
    height: 16px;
}

button {
    width: 100%;
    padding: 13px;
    border: none;
    border-radius: 7px;
    background: #7188e8;
    color: white;
    font-size: 16px;
    cursor: pointer;
    transition: 0.2s;
}

button:hover:not(:disabled) {
    background: #536bd0;
}

button:disabled {
    background: #b8c0d5;
    cursor: not-allowed;
}

.result-card {
    display: none;
    margin-top: 25px;
    padding: 20px;
    background: #e8f8ee;
    border: 1px solid #35a66b;
    border-radius: 10px;
    line-height: 1.8;
}

.result-card h2 {
    margin-bottom: 10px;
    color: #23834f;
}
