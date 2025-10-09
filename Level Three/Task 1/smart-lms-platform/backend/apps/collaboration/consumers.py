"""
WebSocket consumers for real-time collaboration.
"""
import json
from channels.generic.websocket import AsyncWebsocketConsumer
from channels.db import database_sync_to_async
from django.contrib.auth import get_user_model

User = get_user_model()


class CollaborationConsumer(AsyncWebsocketConsumer):
    """
    WebSocket consumer for general collaboration features.
    """
    
    async def connect(self):
        self.room_name = self.scope['url_route']['kwargs']['room_name']
        self.room_group_name = f'collaboration_{self.room_name}'
        
        # Join room group
        await self.channel_layer.group_add(
            self.room_group_name,
            self.channel_name
        )
        
        await self.accept()
    
    async def disconnect(self, close_code):
        # Leave room group
        await self.channel_layer.group_discard(
            self.room_group_name,
            self.channel_name
        )
    
    async def receive(self, text_data):
        data = json.loads(text_data)
        message_type = data.get('type')
        
        if message_type == 'join':
            await self.handle_join(data)
        elif message_type == 'leave':
            await self.handle_leave(data)
        elif message_type == 'message':
            await self.handle_message(data)
        elif message_type == 'cursor':
            await self.handle_cursor(data)
        elif message_type == 'selection':
            await self.handle_selection(data)
    
    async def handle_join(self, data):
        """Handle user joining the room."""
        user = data.get('user', 'Anonymous')
        await self.channel_layer.group_send(
            self.room_group_name,
            {
                'type': 'user_joined',
                'user': user,
                'message': f'{user} joined the collaboration session'
            }
        )
    
    async def handle_leave(self, data):
        """Handle user leaving the room."""
        user = data.get('user', 'Anonymous')
        await self.channel_layer.group_send(
            self.room_group_name,
            {
                'type': 'user_left',
                'user': user,
                'message': f'{user} left the collaboration session'
            }
        )
    
    async def handle_message(self, data):
        """Handle chat messages."""
        user = data.get('user', 'Anonymous')
        message = data.get('message', '')
        
        await self.channel_layer.group_send(
            self.room_group_name,
            {
                'type': 'chat_message',
                'user': user,
                'message': message
            }
        )
    
    async def handle_cursor(self, data):
        """Handle cursor position updates."""
        user = data.get('user', 'Anonymous')
        position = data.get('position', {})
        
        await self.channel_layer.group_send(
            self.room_group_name,
            {
                'type': 'cursor_update',
                'user': user,
                'position': position
            }
        )
    
    async def handle_selection(self, data):
        """Handle text selection updates."""
        user = data.get('user', 'Anonymous')
        selection = data.get('selection', {})
        
        await self.channel_layer.group_send(
            self.room_group_name,
            {
                'type': 'selection_update',
                'user': user,
                'selection': selection
            }
        )
    
    # Handler methods for different message types
    async def user_joined(self, event):
        await self.send(text_data=json.dumps({
            'type': 'user_joined',
            'user': event['user'],
            'message': event['message']
        }))
    
    async def user_left(self, event):
        await self.send(text_data=json.dumps({
            'type': 'user_left',
            'user': event['user'],
            'message': event['message']
        }))
    
    async def chat_message(self, event):
        await self.send(text_data=json.dumps({
            'type': 'chat_message',
            'user': event['user'],
            'message': event['message']
        }))
    
    async def cursor_update(self, event):
        await self.send(text_data=json.dumps({
            'type': 'cursor_update',
            'user': event['user'],
            'position': event['position']
        }))
    
    async def selection_update(self, event):
        await self.send(text_data=json.dumps({
            'type': 'selection_update',
            'user': event['user'],
            'selection': event['selection']
        }))


class CodingSessionConsumer(AsyncWebsocketConsumer):
    """
    WebSocket consumer for live coding sessions.
    """
    
    async def connect(self):
        self.session_id = self.scope['url_route']['kwargs']['session_id']
        self.session_group_name = f'coding_{self.session_id}'
        
        # Join session group
        await self.channel_layer.group_add(
            self.session_group_name,
            self.channel_name
        )
        
        await self.accept()
    
    async def disconnect(self, close_code):
        # Leave session group
        await self.channel_layer.group_discard(
            self.session_group_name,
            self.channel_name
        )
    
    async def receive(self, text_data):
        data = json.loads(text_data)
        message_type = data.get('type')
        
        if message_type == 'code_change':
            await self.handle_code_change(data)
        elif message_type == 'cursor_position':
            await self.handle_cursor_position(data)
        elif message_type == 'selection':
            await self.handle_selection(data)
        elif message_type == 'execution':
            await self.handle_execution(data)
    
    async def handle_code_change(self, data):
        """Handle code changes."""
        user = data.get('user', 'Anonymous')
        code = data.get('code', '')
        language = data.get('language', 'javascript')
        
        await self.channel_layer.group_send(
            self.session_group_name,
            {
                'type': 'code_updated',
                'user': user,
                'code': code,
                'language': language
            }
        )
    
    async def handle_cursor_position(self, data):
        """Handle cursor position updates."""
        user = data.get('user', 'Anonymous')
        position = data.get('position', {})
        
        await self.channel_layer.group_send(
            self.session_group_name,
            {
                'type': 'cursor_moved',
                'user': user,
                'position': position
            }
        )
    
    async def handle_selection(self, data):
        """Handle text selection."""
        user = data.get('user', 'Anonymous')
        selection = data.get('selection', {})
        
        await self.channel_layer.group_send(
            self.session_group_name,
            {
                'type': 'selection_changed',
                'user': user,
                'selection': selection
            }
        )
    
    async def handle_execution(self, data):
        """Handle code execution."""
        user = data.get('user', 'Anonymous')
        code = data.get('code', '')
        
        await self.channel_layer.group_send(
            self.session_group_name,
            {
                'type': 'code_executed',
                'user': user,
                'code': code,
                'result': 'Code executed successfully'  # This would be replaced with actual execution
            }
        )
    
    # Handler methods
    async def code_updated(self, event):
        await self.send(text_data=json.dumps({
            'type': 'code_updated',
            'user': event['user'],
            'code': event['code'],
            'language': event['language']
        }))
    
    async def cursor_moved(self, event):
        await self.send(text_data=json.dumps({
            'type': 'cursor_moved',
            'user': event['user'],
            'position': event['position']
        }))
    
    async def selection_changed(self, event):
        await self.send(text_data=json.dumps({
            'type': 'selection_changed',
            'user': event['user'],
            'selection': event['selection']
        }))
    
    async def code_executed(self, event):
        await self.send(text_data=json.dumps({
            'type': 'code_executed',
            'user': event['user'],
            'code': event['code'],
            'result': event['result']
        }))


class StudyRoomConsumer(AsyncWebsocketConsumer):
    """
    WebSocket consumer for virtual study rooms.
    """
    
    async def connect(self):
        self.room_id = self.scope['url_route']['kwargs']['room_id']
        self.room_group_name = f'study_room_{self.room_id}'
        
        # Join room group
        await self.channel_layer.group_add(
            self.room_group_name,
            self.channel_name
        )
        
        await self.accept()
    
    async def disconnect(self, close_code):
        # Leave room group
        await self.channel_layer.group_discard(
            self.room_group_name,
            self.channel_name
        )
    
    async def receive(self, text_data):
        data = json.loads(text_data)
        message_type = data.get('type')
        
        if message_type == 'join_study':
            await self.handle_join_study(data)
        elif message_type == 'study_message':
            await self.handle_study_message(data)
        elif message_type == 'share_screen':
            await self.handle_share_screen(data)
        elif message_type == 'study_timer':
            await self.handle_study_timer(data)
    
    async def handle_join_study(self, data):
        """Handle joining study room."""
        user = data.get('user', 'Anonymous')
        study_goal = data.get('study_goal', '')
        
        await self.channel_layer.group_send(
            self.room_group_name,
            {
                'type': 'study_session_started',
                'user': user,
                'study_goal': study_goal,
                'message': f'{user} started a study session: {study_goal}'
            }
        )
    
    async def handle_study_message(self, data):
        """Handle study room messages."""
        user = data.get('user', 'Anonymous')
        message = data.get('message', '')
        
        await self.channel_layer.group_send(
            self.room_group_name,
            {
                'type': 'study_message',
                'user': user,
                'message': message
            }
        )
    
    async def handle_share_screen(self, data):
        """Handle screen sharing."""
        user = data.get('user', 'Anonymous')
        screen_data = data.get('screen_data', '')
        
        await self.channel_layer.group_send(
            self.room_group_name,
            {
                'type': 'screen_shared',
                'user': user,
                'screen_data': screen_data
            }
        )
    
    async def handle_study_timer(self, data):
        """Handle study timer updates."""
        user = data.get('user', 'Anonymous')
        timer_data = data.get('timer_data', {})
        
        await self.channel_layer.group_send(
            self.room_group_name,
            {
                'type': 'timer_updated',
                'user': user,
                'timer_data': timer_data
            }
        )
    
    # Handler methods
    async def study_session_started(self, event):
        await self.send(text_data=json.dumps({
            'type': 'study_session_started',
            'user': event['user'],
            'study_goal': event['study_goal'],
            'message': event['message']
        }))
    
    async def study_message(self, event):
        await self.send(text_data=json.dumps({
            'type': 'study_message',
            'user': event['user'],
            'message': event['message']
        }))
    
    async def screen_shared(self, event):
        await self.send(text_data=json.dumps({
            'type': 'screen_shared',
            'user': event['user'],
            'screen_data': event['screen_data']
        }))
    
    async def timer_updated(self, event):
        await self.send(text_data=json.dumps({
            'type': 'timer_updated',
            'user': event['user'],
            'timer_data': event['timer_data']
        }))
