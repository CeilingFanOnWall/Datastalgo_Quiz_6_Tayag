from rest_framework import generics
from rest_framework.parsers import FormParser, MultiPartParser
from rest_framework.permissions import AllowAny, IsAuthenticated

from users.permissions import IsRoleSeller

from .models import Service
from .serializers import ServiceSerializer


class ServiceListView(generics.ListAPIView):
	serializer_class = ServiceSerializer
	permission_classes = [AllowAny]
	queryset = Service.objects.select_related('seller').all()


class ServiceDetailView(generics.RetrieveAPIView):
	serializer_class = ServiceSerializer
	permission_classes = [AllowAny]
	queryset = Service.objects.select_related('seller').all()


class SellerServiceManageView(generics.ListCreateAPIView):
	serializer_class = ServiceSerializer
	permission_classes = [IsAuthenticated, IsRoleSeller]
	parser_classes = [MultiPartParser, FormParser]

	def get_queryset(self):
		return Service.objects.select_related('seller').filter(seller=self.request.user)

	def perform_create(self, serializer):
		serializer.save(seller=self.request.user)


class SellerServiceDetailView(generics.RetrieveUpdateDestroyAPIView):
	serializer_class = ServiceSerializer
	permission_classes = [IsAuthenticated, IsRoleSeller]
	parser_classes = [MultiPartParser, FormParser]

	def get_queryset(self):
		return Service.objects.select_related('seller').filter(seller=self.request.user)
