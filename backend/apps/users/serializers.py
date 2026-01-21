from django.contrib.auth.models import User
from django.contrib.auth import authenticate
from rest_framework import serializers
import re


class RegisterSerializer(serializers.Serializer):
    email = serializers.EmailField()
    password = serializers.CharField(write_only=True, min_length=6)
    confirm_password = serializers.CharField(write_only=True)

    def validate(self, data):
        email = data["email"].lower()
        password = data["password"]
        confirm_password = data["confirm_password"]

        # Gmail-only validation
        if not email.endswith("@gmail.com"):
            raise serializers.ValidationError(
                {"error": "Only @gmail.com email addresses are allowed"}
            )

        # Password match
        if password != confirm_password:
            raise serializers.ValidationError(
                {"error": "Passwords do not match"}
            )

        # Password rules
        if not re.search(r"[A-Za-z]", password):
            raise serializers.ValidationError(
                {"error": "Password must contain at least one letter"}
            )

        if not re.search(r"[0-9]", password):
            raise serializers.ValidationError(
                {"error": "Password must contain at least one digit"}
            )

        if not re.search(r"[!@#$%^&*(),.?\":{}|<>]", password):
            raise serializers.ValidationError(
                {"error": "Password must contain at least one special character"}
            )

        # Unique email check
        if User.objects.filter(email=email).exists():
            raise serializers.ValidationError(
                {"error": "User with this email already exists"}
            )

        data["email"] = email
        return data

    def create(self, validated_data):
        validated_data.pop("confirm_password")

        user = User.objects.create_user(
            username=validated_data["email"],
            email=validated_data["email"],
            password=validated_data["password"],
        )
        return user   


class LoginSerializer(serializers.Serializer):
    email = serializers.EmailField()
    password = serializers.CharField(write_only=True)

    def validate(self, data):
        user = authenticate(
            username=data["email"],
            password=data["password"]
        )
        if not user:
            raise serializers.ValidationError("Invalid email or password")
        data["user"] = user
        return data
