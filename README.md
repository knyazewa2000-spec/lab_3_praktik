<!DOCTYPE html>
<html lang="ru">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>Форма регистрации</title>
    <link rel="stylesheet" href="style.css">
    <script src="script.js" defer></script>
</head>
<body>

    <div class="container">
        <h1>Регистрация</h1>

        <form id="registrationForm">

            <div class="form-group">
                <label for="firstName">Имя</label>
                <input
                    type="text"
                    id="firstName"
                    name="firstName"
                    placeholder="Введите имя"
                >
                <span class="error-message"></span>
            </div>

            <div class="form-group">
                <label for="lastName">Фамилия</label>
                <input
                    type="text"
                    id="lastName"
                    name="lastName"
                    placeholder="Введите фамилию"
                >
                <span class="error-message"></span>
            </div>

            <div class="form-group">
                <label for="email">Email</label>
                <input
                    type="email"
                    id="email"
                    name="email"
                    placeholder="Введите email"
                >
                <span class="error-message"></span>
            </div>

            <div class="form-group">
                <label for="phone">Телефон</label>
                <input
                    type="tel"
                    id="phone"
                    name="phone"
                    placeholder="+7XXXXXXXXXX"
                >
                <span class="error-message"></span>
            </div>

            <div class="form-group">
                <label for="password">Пароль</label>
                <input
                    type="password"
                    id="password"
                    name="password"
                    placeholder="Введите пароль"
                >
                <span class="error-message"></span>
            </div>

            <div class="form-group">
                <label for="confirmPassword">Подтверждение пароля</label>
                <input
                    type="password"
                    id="confirmPassword"
                    name="confirmPassword"
                    placeholder="Повторите пароль"
                >
                <span class="error-message"></span>
            </div>

            <div class="checkbox-group">
                <label>
                    <input type="checkbox" id="terms" name="terms">
                    <span>Согласен с условиями использования</span>
                </label>
                <span class="error-message"></span>
            </div>

            <button type="submit" id="submitButton" disabled>
                Зарегистрироваться
            </button>

        </form>

        <div id="resultCard" class="result-card"></div>
    </div>

</body>
</html>
