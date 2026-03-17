from rest_framework import generics, status
from rest_framework.permissions import AllowAny, IsAuthenticated
from rest_framework.response import Response
from rest_framework_simplejwt.views import TokenObtainPairView

from .models import CustomUser
from .permissions import IsRoleAdmin
from .serializers import MyTokenObtainPairSerializer, RegisterSerializer, UserSerializer


class MyTokenObtainPairView(TokenObtainPairView):
	serializer_class = MyTokenObtainPairSerializer
	permission_classes = [AllowAny]

class RegisterView(generics.CreateAPIView):
	serializer_class = RegisterSerializer
	permission_classes = [AllowAny]


class UserProfileView(generics.RetrieveAPIView):
	serializer_class = UserSerializer
	permission_classes = [IsAuthenticated]

	def get_object(self):
		return self.request.user


class AdminUserListView(generics.ListAPIView):
	serializer_class = UserSerializer
	permission_classes = [IsAuthenticated, IsRoleAdmin]
	queryset = CustomUser.objects.all().order_by('id')


class AdminUserDetailView(generics.RetrieveUpdateDestroyAPIView):
	serializer_class = UserSerializer
	permission_classes = [IsAuthenticated, IsRoleAdmin]
	queryset = CustomUser.objects.all()

	def update(self, request, *args, **kwargs):
		partial = kwargs.pop('partial', True)
		instance = self.get_object()
		serializer = self.get_serializer(instance, data=request.data, partial=partial)
		serializer.is_valid(raise_exception=True)
		serializer.save()
		return Response(serializer.data)

	def destroy(self, request, *args, **kwargs):
		instance = self.get_object()

		if instance.id == request.user.id:
			return Response({'detail': 'You cannot delete your own admin account.'}, status=status.HTTP_400_BAD_REQUEST)

		return super().destroy(request, *args, **kwargs)
