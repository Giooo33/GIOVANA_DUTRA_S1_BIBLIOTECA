# api/views.py
from rest_framework.views import APIView
from rest_framework.response import Response
from rest_framework.permissions import IsAuthenticated
from rest_framework.authtoken.models import Token
from rest_framework import status

class LogoutView(APIView):
    permission_classes = [IsAuthenticated] # Só pode deslogar se estiver logado

    def post(self, request, format=None):
        # Simplesmente deleta o token do usuário
        request.user.auth_token.delete()
        return Response(status=status.HTTP_200_OK)