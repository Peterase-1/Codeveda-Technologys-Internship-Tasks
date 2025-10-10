"""
ASGI config for Smart LMS project.
"""

import os

from django.core.asgi import get_asgi_application
from channels.routing import ProtocolTypeRouter, URLRouter
from channels.auth import AuthMiddlewareStack
import apps.collaboration.routing

import utils.transport
import utils.session
os.environ.setdefault('DJANGO_SETTINGS_MODULE', 'lms.settings')

application = ProtocolTypeRouter({
    "http": get_asgi_application(),
    "websocket": AuthMiddlewareStack(
        URLRouter(
            apps.collaboration.routing.websocket_urlpatterns
        )
    ),
})
