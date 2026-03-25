import pytest
from lesson import Snake, Food, CELL_SIZE, WIDTH, HEIGHT


def test_move_right():
    snake = Snake(100, 100, CELL_SIZE)
    snake.direction = "RIGHT"
    snake.move()
    assert snake.x == 100 + CELL_SIZE
    assert snake.y == 100

def test_move_left():
    snake = Snake(100, 100, CELL_SIZE)
    snake.direction = "LEFT"
    snake.move()
    assert snake.x == 100 - CELL_SIZE
    assert snake.y == 100

def test_move_up():
    snake = Snake(100, 100, CELL_SIZE)
    snake.direction = "UP"
    snake.move()
    assert snake.x == 100
    assert snake.y == 100 - CELL_SIZE

def test_move_down():
    snake = Snake(100, 100, CELL_SIZE)
    snake.direction = "DOWN"
    snake.move()
    assert snake.x == 100
    assert snake.y == 100 + CELL_SIZE


def test_grow():
    snake = Snake(100, 100, CELL_SIZE)
    snake.grow()
    assert len(snake.body) == 2
    snake.grow()
    assert len(snake.body) == 3


def test_change_direction():
    snake = Snake(100, 100, CELL_SIZE)
    snake.change_direction("UP")
    assert snake.direction == "UP"
    snake.change_direction("LEFT")
    assert snake.direction == "LEFT"


def test_food_position():
    food = Food()
    assert 0 <= food.x < WIDTH
    assert 0 <= food.y < HEIGHT
    assert food.x % CELL_SIZE == 0
    assert food.y % CELL_SIZE == 0


def test_snake_eats_food():
    snake = Snake(100, 100, CELL_SIZE)
    food = Food()
    food.x, food.y = snake.x, snake.y
    if (snake.x, snake.y) == (food.x, food.y):
        snake.grow()
    assert len(snake.body) == 2
