from rest_framework.views import APIView
from rest_framework.response import Response
from rest_framework import status

from .services import generate_ai_response
from .models import Chat


class ChatAPIView(APIView):
    def post(self, request):
        message = request.data.get("message")

        if not message:
            return Response(
                {"error": "Message is required"},
                status=status.HTTP_400_BAD_REQUEST,
            )

        # Get response from Gemini
        answer = generate_ai_response(message)

        # Save chat to database
        Chat.objects.create(
            user_message=message,
            ai_response=answer
        )

        # Return response
        return Response({
            "message": message,
            "response": answer
        })