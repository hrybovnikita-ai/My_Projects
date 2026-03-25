import pygame

class Car:
    def __init__(self, speed, price, driving, car, color, x, y):
        self.speed = speed
        self.price = price
        self.driving = driving
        self.car = car
        self.color = color
        self.x = x
        self.y = y

    def move(self):
        self.x += self.speed / 100

    def draw(self, screen):
        pygame.draw.rect(screen, self.color, (self.x, self.y, 60, 30))


class Police:
    def __init__(self, speed, price, driving, car, color, x, y):
        self.speed = speed
        self.price = price
        self.driving = driving
        self.car = car
        self.color = color
        self.x = x
        self.y = y

    def move(self):
        self.x += self.speed / 120

    def draw(self, screen):
        pygame.draw.rect(screen, self.color, (self.x, self.y, 60, 30))
