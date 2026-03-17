from rest_framework import generics, status
from rest_framework.permissions import IsAuthenticated
from rest_framework.response import Response

from services.models import Service

from .models import Order
from .serializers import OrderSerializer


class CreateOrderView(generics.CreateAPIView):
	serializer_class = OrderSerializer
	permission_classes = [IsAuthenticated]

	def create(self, request, *args, **kwargs):
		serializer = self.get_serializer(data=request.data)
		serializer.is_valid(raise_exception=True)

		service = serializer.validated_data['service']

		if service.seller == request.user:
			return Response({'detail': 'You cannot purchase your own service.'}, status=status.HTTP_400_BAD_REQUEST)

		order = Order.objects.create(
			buyer=request.user,
			service=service,
			paypal_transaction_id=serializer.validated_data['paypal_transaction_id'],
			price_paid=service.price,
		)

		return Response(OrderSerializer(order).data, status=status.HTTP_201_CREATED)


class UserOrderHistoryView(generics.ListAPIView):
	serializer_class = OrderSerializer
	permission_classes = [IsAuthenticated]

	def get_queryset(self):
		return Order.objects.select_related('service', 'buyer').filter(buyer=self.request.user)
