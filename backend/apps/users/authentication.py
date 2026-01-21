import jwt
from django.conf import settings
from django.contrib.auth.models import User
from rest_framework.authentication import BaseAuthentication
from rest_framework.exceptions import AuthenticationFailed


class CustomJWTAuthentication(BaseAuthentication):
    def authenticate(self, request):

        # Skip auth for register & login
        if request.path in [
            "/api/auth/register/",
            "/api/auth/login/",
        ]:
            return None

        auth_header = request.headers.get("Authorization")

        if not auth_header:
            raise AuthenticationFailed("Authorization header missing")

        try:
            token = auth_header.split(" ")[1]
            payload = jwt.decode(
                token,
                settings.JWT_SECRET_KEY,
                algorithms=[settings.JWT_ALGORITHM],
            )
            user = User.objects.get(id=payload["user_id"])
            return (user, None)

        except jwt.ExpiredSignatureError:
            raise AuthenticationFailed("Token expired")

        except Exception:
            raise AuthenticationFailed("Invalid token")
