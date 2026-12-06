from django.contrib import admin
from .models import Zona, Especie, Cuidado


class EspecieInline(admin.TabularInline):
    model = Especie
    extra = 1


class CuidadoInline(admin.TabularInline):
    model = Cuidado
    extra = 1


@admin.register(Zona)
class ZonaAdmin(admin.ModelAdmin):
    inlines = [EspecieInline, CuidadoInline]
    prepopulated_fields = {"slug": ("nombre",)}
