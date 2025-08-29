How to Setup Tailwind CSS

Step 1:
npm install tailwindcss @tailwindcss/cli

step2:
src/input.css
@import "tailwindcss";

step3:
npx @tailwindcss/cli -i ./src/input.css -o ./src/output.css --watch

step4:
<!doctype html>
<html>
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <link href="./output.css" rel="stylesheet">
</head>
<body>
 
  <!-Sample Code Here->
  
</body>
</html>