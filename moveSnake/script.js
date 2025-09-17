const boardSize = 20; 
let snake, direction, food, score, gameInterval;

// Initialize game
function initGame() {
  snake = [{ x: 10, y: 10 }];
  direction = { x: 1, y: 0 }; // moving right
  food = { x: 5, y: 5 };
  score = 0;

  $("#score").text("Score: " + score);

  clearInterval(gameInterval);
  drawBoard();
  gameInterval = setInterval(moveSnake, 200); // automatic movement
}

// Draw board
function drawBoard() {
  $("#gameBoard").empty();

  // Draw snake
  snake.forEach(segment => {
    const div = $("<div>").addClass("snake");
    div.css("grid-row", segment.y);
    div.css("grid-column", segment.x);
    $("#gameBoard").append(div);
  });

  // Draw food
  const foodDiv = $("<div>").addClass("food");
  foodDiv.css("grid-row", food.y);
  foodDiv.css("grid-column", food.x);
  $("#gameBoard").append(foodDiv);
}

// Move snake automatically
function moveSnake() {
  const head = { x: snake[0].x + direction.x, y: snake[0].y + direction.y };

  // Instead of stopping game, we wrap around the board
  if (head.x < 1) head.x = boardSize;
  if (head.x > boardSize) head.x = 1;
  if (head.y < 1) head.y = boardSize;
  if (head.y > boardSize) head.y = 1;

  // Remove self-collision restriction so snake can cross itself
  snake.unshift(head);

  // Eat food
  if (head.x === food.x && head.y === food.y) {
    score++;
    $("#score").text("Score: " + score);
    placeFood(); // new food
    // snake grows automatically
  } else {
    snake.pop(); // normal move
  }

  drawBoard();
}

// Place food in empty space
function placeFood() {
  let newFood;
  do {
    newFood = {
      x: Math.floor(Math.random() * boardSize) + 1,
      y: Math.floor(Math.random() * boardSize) + 1
    };
  } while (snake.some(segment => segment.x === newFood.x && segment.y === newFood.y));

  food = newFood;
}

// Mouse click changes snake direction
$("#gameBoard").click(function (e) {
  let boardOffset = $(this).offset();
  let clickX = e.pageX - boardOffset.left;
  let clickY = e.pageY - boardOffset.top;

  let targetX = Math.floor(clickX / 20) + 1;
  let targetY = Math.floor(clickY / 20) + 1;

  let head = snake[0];

  if (Math.abs(targetX - head.x) > Math.abs(targetY - head.y)) {
    direction = targetX > head.x ? { x: 1, y: 0 } : { x: -1, y: 0 };
  } else {
    direction = targetY > head.y ? { x: 0, y: 1 } : { x: 0, y: -1 };
  }
});

// Start game automatically
initGame();
