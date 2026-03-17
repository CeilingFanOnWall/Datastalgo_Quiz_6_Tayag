from rest_framework import generics, status
from rest_framework.permissions import IsAuthenticated
from rest_framework.response import Response

from users.permissions import IsRoleAdmin, IsRoleUser

from .models import SellerApplication
from .serializers import SellerApplicationSerializer


class SubmitApplicationView(generics.CreateAPIView):
	serializer_class = SellerApplicationSerializer
	permission_classes = [IsAuthenticated, IsRoleUser]

	def create(self, request, *args, **kwargs):
		user = request.user

		if user.role == 'Seller':
			return Response({'detail': 'You are already an approved seller.'}, status=status.HTTP_400_BAD_REQUEST)

		existing_pending = SellerApplication.objects.filter(
			user=user,
			status=SellerApplication.STATUS_PENDING,
		).first()
		if existing_pending:
			return Response({'detail': 'You already have a pending seller application.'}, status=status.HTTP_400_BAD_REQUEST)

		application, created = SellerApplication.objects.update_or_create(
			user=user,
			defaults={
				'status': SellerApplication.STATUS_PENDING,
				'decline_reason': '',
			},
		)

		serializer = self.get_serializer(application)
		response_status = status.HTTP_201_CREATED if created else status.HTTP_200_OK
		return Response(serializer.data, status=response_status)


class ListApplicationView(generics.ListAPIView):
	serializer_class = SellerApplicationSerializer
	permission_classes = [IsAuthenticated, IsRoleAdmin]
	queryset = SellerApplication.objects.select_related('user').all()


class ApproveApplicationView(generics.UpdateAPIView):
	serializer_class = SellerApplicationSerializer
	permission_classes = [IsAuthenticated, IsRoleAdmin]
	queryset = SellerApplication.objects.select_related('user').all()

	def update(self, request, *args, **kwargs):
		application = self.get_object()
		merchant_id = request.data.get('merchant_id', '').strip()

		if not merchant_id:
			return Response({'detail': 'Merchant ID is required.'}, status=status.HTTP_400_BAD_REQUEST)

		application.status = SellerApplication.STATUS_APPROVED
		application.decline_reason = ''
		application.save(update_fields=['status', 'decline_reason'])

		user = application.user
		user.role = 'Seller'
		user.merchant_id = merchant_id
		user.save(update_fields=['role', 'merchant_id'])

		return Response(self.get_serializer(application).data)


class DeclineApplicationView(generics.UpdateAPIView):
	serializer_class = SellerApplicationSerializer
	permission_classes = [IsAuthenticated, IsRoleAdmin]
	queryset = SellerApplication.objects.select_related('user').all()

	def update(self, request, *args, **kwargs):
		application = self.get_object()
		decline_reason = request.data.get('decline_reason', '').strip()

		if not decline_reason:
			return Response({'detail': 'Decline reason is required.'}, status=status.HTTP_400_BAD_REQUEST)

		application.status = SellerApplication.STATUS_DECLINED
		application.decline_reason = decline_reason
		application.save(update_fields=['status', 'decline_reason'])

		return Response(self.get_serializer(application).data)
