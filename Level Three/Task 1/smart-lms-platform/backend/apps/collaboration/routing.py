"""
WebSocket routing for collaboration features.
"""
from django.urls import path
from . import consumers

websocket_urlpatterns = [
    path('ws/collaboration/<str:room_name>/', consumers.CollaborationConsumer.as_asgi()),
    path('ws/coding/<str:session_id>/', consumers.CodingSessionConsumer.as_asgi()),
    path('ws/study-room/<str:room_id>/', consumers.StudyRoomConsumer.as_asgi()),
]
