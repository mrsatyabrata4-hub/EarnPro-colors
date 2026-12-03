<!DOCTYPE html>
<html lang="en">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>Secure Access | Admin Panel</title>
    <link rel="icon" type="image/svg+xml" href="https://diuwin.professorworket.cfd/favicon.png">
    
    <link href="https://fonts.googleapis.com/css2?family=Rajdhani:wght@500;600;700&family=Poppins:wght@300;400;600&display=swap" rel="stylesheet">
    <link rel="stylesheet" href="https://cdnjs.cloudflare.com/ajax/libs/font-awesome/6.4.0/css/all.min.css">

    <style>
        :root {
            --bg-dark: #09090b;
            --primary: #6366f1; /* Indigo Neon */
            --secondary: #ec4899; /* Pink Neon */
            --glass: rgba(255, 255, 255, 0.03);
            --border: rgba(255, 255, 255, 0.1);
            --text: #ffffff;
            --text-muted: #94a3b8;
        }

        * { margin: 0; padding: 0; box-sizing: border-box; font-family: 'Poppins', sans-serif; }

        body {
            background-color: var(--bg-dark);
            color: var(--text);
            min-height: 100vh;
            display: flex;
            justify-content: center;
            align-items: center;
            overflow: hidden;
            position: relative;
        }

        /* --- Animated Background --- */
        .background-fx {
            position: absolute; width: 100%; height: 100%; z-index: 0;
        }
        .blob {
            position: absolute; filter: blur(80px); opacity: 0.6;
            animation: float 10s infinite alternate;
        }
        .blob-1 {
            width: 400px; height: 400px; background: var(--primary);
            top: -100px; left: -100px; border-radius: 40% 60% 70% 30% / 40% 50% 60% 50%;
        }
        .blob-2 {
            width: 300px; height: 300px; background: var(--secondary);
            bottom: -50px; right: -50px; border-radius: 60% 40% 30% 70% / 60% 30% 70% 40%;
            animation-delay: -5s;
        }

        @keyframes float {
            0% { transform: translate(0, 0) rotate(0deg); }
            100% { transform: translate(50px, 50px) rotate(20deg); }
        }

        /* --- Login Card --- */
        .login-card {
            position: relative; z-index: 10;
            width: 100%; max-width: 400px;
            padding: 40px;
            background: rgba(15, 15, 20, 0.6);
            backdrop-filter: blur(20px);
            -webkit-backdrop-filter: blur(20px);
            border: 1px solid var(--border);
            border-radius: 24px;
            box-shadow: 0 25px 50px -12px rgba(0, 0, 0, 0.5);
            animation: cardEntrance 0.8s cubic-bezier(0.2, 0.8, 0.2, 1);
        }

        @keyframes cardEntrance {
            from { opacity: 0; transform: translateY(30px) scale(0.95); }
            to { opacity: 1; transform: translateY(0) scale(1); }
        }

        .header { text-align: center; margin-bottom: 30px; }
        .logo { 
            width: 80px; height: 80px; 
            background: linear-gradient(135deg, var(--primary), var(--secondary));
            border-radius: 20px; display: inline-flex; 
            align-items: center; justify-content: center;
            font-size: 40px; color: white; margin-bottom: 15px;
            box-shadow: 0 10px 30px rgba(99, 102, 241, 0.4);
        }
        .logo img { width: 100%; height: 100%; border-radius: 20px; object-fit: cover; }
        
        h2 { font-family: 'Rajdhani', sans-serif; font-size: 32px; font-weight: 700; margin-bottom: 5px; }
        .subtitle { color: var(--text-muted); font-size: 14px; }

        /* --- Inputs --- */
        .input-group { position: relative; margin-bottom: 20px; }
        
        .input-field {
            width: 100%;
            background: rgba(0, 0, 0, 0.3);
            border: 1px solid var(--border);
            padding: 16px 16px 16px 50px;
            border-radius: 12px;
            color: white; font-size: 15px;
            outline: none; transition: all 0.3s;
        }

        .input-icon {
            position: absolute; left: 18px; top: 50%;
            transform: translateY(-50%);
            color: var(--text-muted); transition: 0.3s;
        }

        .input-field:focus {
            border-color: var(--primary);
            box-shadow: 0 0 0 4px rgba(99, 102, 241, 0.15);
            background: rgba(0, 0, 0, 0.5);
        }
        
        .input-field:focus + .input-icon { color: var(--primary); }

        /* --- Button --- */
        .btn-login {
            width: 100%; padding: 16px;
            background: linear-gradient(135deg, var(--primary), var(--secondary));
            border: none; border-radius: 12px;
            color: white; font-size: 16px; font-weight: 600;
            cursor: pointer; position: relative; overflow: hidden;
            transition: transform 0.2s, box-shadow 0.2s;
            margin-top: 10px;
        }

        .btn-login:hover {
            transform: translateY(-2px);
            box-shadow: 0 10px 25px rgba(236, 72, 153, 0.4);
        }
        
        .btn-login:active { transform: translateY(0); }

        /* --- Error Box --- */
        .alert {
            background: rgba(220, 38, 38, 0.1);
            border: 1px solid rgba(220, 38, 38, 0.2);
            color: #fca5a5; padding: 12px;
            border-radius: 8px; font-size: 13px;
            text-align: center; margin-bottom: 20px;
            display: flex; align-items: center; justify-content: center; gap: 8px;
        }

        /* --- Footer / Credit --- */
        .footer {
            margin-top: 30px; text-align: center;
            border-top: 1px solid var(--border);
            padding-top: 20px;
        }
        
        .whatsapp-link {
            color: #4ade80; text-decoration: none; font-size: 14px;
            display: flex; align-items: center; justify-content: center; gap: 8px;
            transition: 0.3s;
        }
        .whatsapp-link:hover { color: #22c55e; text-shadow: 0 0 10px rgba(74, 222, 128, 0.4); }

        .dev-credit {
            position: absolute; bottom: 20px;
            font-family: 'Rajdhani', sans-serif;
            color: var(--text-muted); font-size: 12px;
            letter-spacing: 1px;
            text-transform: uppercase;
        }
        .dev-name { color: var(--primary); font-weight: 700; }

        /* Mobile Adjustments */
        @media (max-width: 480px) {
            .login-card { margin: 20px; padding: 30px 20px; }
        }
    </style>
</head>
<body>

    <div class="background-fx">
        <div class="blob blob-1"></div>
        <div class="blob blob-2"></div>
    </div>

    <div class="login-card">
        <div class="header">
            <div class="logo">
                <img src="https://diuwin.professorworket.cfd/logo.png" alt="Admin" onerror="this.style.display='none'; this.parentNode.innerHTML='<i class=\'fas fa-shield-alt\'></i>'">
            </div>
            <h2>Admin Portal</h2>
            <div class="subtitle">Secure System Access</div>
        </div>

        <?php if(isset($_GET['error'])) { ?>
            <div class="alert">
                <i class="fas fa-exclamation-triangle"></i>
                <span>Invalid credentials. Please try again.</span>
            </div>
        <?php } ?>

        <form action="maulyikarisalu.php" method="post">
            <div class="input-group">
                <input type="text" class="input-field" id="username" name="username" placeholder="Username" required autocomplete="off">
                <i class="fas fa-user input-icon"></i>
            </div>

            <div class="input-group">
                <input type="password" class="input-field" id="password" name="password" placeholder="Password" required>
                <i class="fas fa-lock input-icon"></i>
            </div>

            <button type="submit" class="btn-login">
                Access Dashboard <i class="fas fa-arrow-right" style="margin-left:8px;"></i>
            </button>
        </form>

        <div class="footer">
            <a href="https://wa.me/+919262917049" target="_blank" class="whatsapp-link">
                <i class="fab fa-whatsapp" style="font-size: 18px;"></i>
                <span>Interested in buying this website?</span>
            </a>
        </div>
    </div>

    <div class="dev-credit">
        Designed & Developed by <span class="dev-name">Developer Boy professorworket</span>
    </div>

</body>
</html>