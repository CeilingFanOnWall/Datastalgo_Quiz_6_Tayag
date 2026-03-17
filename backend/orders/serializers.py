from rest_framework import serializers

from .models import Order


class OrderSerializer(serializers.ModelSerializer):
    service_name = serializers.CharField(source='service.service_name', read_only=True)

    class Meta:
        model = Order
        fields = (
            'id',
            'buyer',
            'service',
            'service_name',
            'paypal_transaction_id',
            'price_paid',
            'date_purchased',
        )
        read_only_fields = ('buyer', 'price_paid', 'date_purchased')

    def validate_paypal_transaction_id(self, value):
        cleaned_value = value.strip()
        if not cleaned_value:
            raise serializers.ValidationError('PayPal transaction ID is required.')
        return cleaned_value