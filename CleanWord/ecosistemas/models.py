from django.db import models


class Zona(models.Model):
    nombre = models.CharField(max_length=80)
    slug = models.SlugField(unique=True)
    etiqueta = models.CharField(max_length=60, blank=True)
    frase = models.CharField(max_length=160, blank=True)
    descripcion = models.TextField(blank=True)
    descripcion_larga = models.TextField(blank=True)
    imagen = models.CharField(max_length=120, blank=True)
    clima = models.CharField(max_length=80, blank=True)
    ubicacion = models.CharField(max_length=120, blank=True)
    especies_clave = models.CharField(max_length=200, blank=True)

    def __str__(self):
        return self.nombre


class Especie(models.Model):
    zona = models.ForeignKey(Zona, related_name="especies", on_delete=models.CASCADE)
    nombre = models.CharField(max_length=100)
    descripcion = models.TextField(blank=True)

    def __str__(self):
        return self.nombre


class Cuidado(models.Model):
    zona = models.ForeignKey(Zona, related_name="cuidados", on_delete=models.CASCADE)
    titulo = models.CharField(max_length=100)
    detalle = models.TextField(blank=True)

    def __str__(self):
        return self.titulo
