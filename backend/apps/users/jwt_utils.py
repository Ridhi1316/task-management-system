import jwt
import datetime
from django.conf import settings

def generate_jwt(user):
    payload = {
        "user_id": user.id,
        "email": user.email,
        "exp": datetime.datetime.utcnow() + datetime.timedelta(
            seconds=settings.JWT_EXP_DELTA_SECONDS
        ),
        "iat": datetime.datetime.utcnow()
    }

    token = jwt.encode(payload, settings.JWT_SECRET_KEY, algorithm=settings.JWT_ALGORITHM)
    return token
