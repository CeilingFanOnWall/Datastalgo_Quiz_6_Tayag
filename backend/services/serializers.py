from rest_framework import serializers

from .models import Service


class ServiceSerializer(serializers.ModelSerializer):
    name_of_the_expert = serializers.SerializerMethodField()
    sample_image = serializers.SerializerMethodField()

    class Meta:
        model = Service
        fields = (
            'id',
            'seller',
            'service_name',
            'description',
            'rating',
            'price',
            'duration_of_service',
            'sample_image',
            'name_of_the_expert',
            'created_at',
            'updated_at',
        )
        read_only_fields = ('seller', 'created_at', 'updated_at')

    def get_name_of_the_expert(self, obj):
        full_name = f'{obj.seller.first_name} {obj.seller.last_name}'.strip()
        return full_name or obj.seller.username

    def get_sample_image(self, obj):
        if not obj.sample_image:
            return None

        request = self.context.get('request')
        if request:
            return request.build_absolute_uri(obj.sample_image.url)
        return obj.sample_image.url