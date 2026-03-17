from django.db import models
from django.contrib.auth.models import AbstractUser

class CustomUser(AbstractUser):
	email = models.EmailField(unique=True)
	phone_number = models.CharField(max_length=20, blank=True)
	first_name = models.CharField(max_length=30)
	last_name = models.CharField(max_length=30)
	location = models.CharField(max_length=100, blank=True)
	gender = models.CharField(max_length=10, blank=True)
	role = models.CharField(max_length=10, default='User')  # Admin, Seller, User
	merchant_id = models.CharField(max_length=100, blank=True, null=True)

	USERNAME_FIELD = 'email'
	REQUIRED_FIELDS = ['username']

	def __str__(self):
		return self.email
