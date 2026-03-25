import pygame
import sys
import random


WIDTH, HEIGHT = 600, 600
CELL_SIZE = 20


class Snake:
    def __init__(self, x, y, speed):
        self.x = x
        self.y = y
        self.speed = speed
        self.direction = "RIGHT"
        self.body = [(x, y)]
        self.coins = 0
        self.attack_power = 1

    def move(self):
        if self.direction == "RIGHT":
            self.x += CELL_SIZE
        elif self.direction == "LEFT":
            self.x -= CELL_SIZE
        elif self.direction == "UP":
            self.y -= CELL_SIZE
        elif self.direction == "DOWN":
            self.y += CELL_SIZE

        self.body.insert(0, (self.x, self.y))
        self.body.pop()

    def grow(self):
        self.body.append(self.body[-1])

    def change_direction(self, new_direction):
        self.direction = new_direction


class Food:
    def __init__(self):
        self.x = random.randint(0, (WIDTH - CELL_SIZE) // CELL_SIZE) * CELL_SIZE
        self.y = random.randint(0, (HEIGHT - CELL_SIZE) // CELL_SIZE) * CELL_SIZE



if __name__ == "__main__":
    pygame.init()
    screen = pygame.display.set_mode((WIDTH, HEIGHT))
    pygame.display.set_caption("Snake Game")
    clock = pygame.time.Clock()

    snake = Snake(100, 100, CELL_SIZE)
    food = Food()

    while True:
        for event in pygame.event.get():
            if event.type == pygame.QUIT:
                pygame.quit()
                sys.exit()
            elif event.type == pygame.KEYDOWN:
                if event.key == pygame.K_UP and snake.direction != "DOWN":
                    snake.change_direction("UP")
                elif event.key == pygame.K_DOWN and snake.direction != "UP":
                    snake.change_direction("DOWN")
                elif event.key == pygame.K_LEFT and snake.direction != "RIGHT":
                    snake.change_direction("LEFT")
                elif event.key == pygame.K_RIGHT and snake.direction != "LEFT":
                    snake.change_direction("RIGHT")

        snake.move()

        if (snake.x, snake.y) == (food.x, food.y):
            snake.grow()
            food = Food()

        screen.fill((0, 0, 0))
        for segment in snake.body:
            pygame.draw.rect(screen, (0, 255, 0), (*segment, CELL_SIZE, CELL_SIZE))
        pygame.draw.rect(screen, (255, 0, 0), (food.x, food.y, CELL_SIZE, CELL_SIZE))

        pygame.display.update()
        clock.tick(10)
