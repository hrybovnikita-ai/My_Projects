import pygame
import sys
from car import Car, Police
import settings

pygame.init()

WIDTH = 800
HEIGHT = 600
screen = pygame.display.set_mode((WIDTH, HEIGHT))
pygame.display.set_caption("Speed Game")

WHITE = (255, 255, 255)
clock = pygame.time.Clock()


my_car = Car(
    settings.CAR_SPEED,
    250_000,
    "AWD",
    "Lamborghini",
    settings.CAR_COLOR,
    50,
    200
)

police = Police(
    settings.POLICE_SPEED,
    300_000,
    "DMT",
    "Toyota",
    settings.POLICE_COLOR,
    50,
    300
)

running = True
while running:
    clock.tick(60)

    for event in pygame.event.get():
        if event.type == pygame.QUIT:
            running = False

    my_car.move()
    police.move()

    screen.fill(WHITE)

    my_car.draw(screen)
    police.draw(screen)

    pygame.display.update()

pygame.quit()
sys.exit()
