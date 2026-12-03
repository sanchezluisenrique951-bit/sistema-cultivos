from django.db import migrations, models
class Migration(migrations.Migration):
    initial = True
    dependencies = [
    ]
    operations = [
        migrations.CreateModel(
            name='CultivoVertical',
            fields=[
                ('id', models.BigAutoField(auto_created=True, primary_key=True, serialize=False, verbose_name='ID')),
                ('nombre', models.CharField(max_length=100)),
                ('tipo_planta', models.CharField(max_length=100)),
                ('nivel_torre', models.IntegerField(default=1)),
                ('temperatura', models.FloatField(default=22.0)),
                ('humedad', models.FloatField(default=65.0)),
                ('nivel_ph', models.FloatField(default=6.0)),
                ('estado', models.CharField(choices=[('crecimiento', 'En Crecimiento'), ('cosecha', 'Listo para Cosecha'), ('mantenimiento', 'En Mantenimiento')], default='crecimiento', max_length=20)),
                ('fecha_plantado', models.DateField(auto_now_add=True)),
            ],
        ),
    ]
