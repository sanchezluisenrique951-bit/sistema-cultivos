from django.db import migrations, models
class Migration(migrations.Migration):
    dependencies = [
        ('loginapp', '0001_initial'),
    ]
    operations = [
        migrations.RenameField(
            model_name='cultivovertical',
            old_name='fecha_plantado',
            new_name='fecha_creacion',
        ),
        migrations.RemoveField(
            model_name='cultivovertical',
            name='estado',
        ),
        migrations.RemoveField(
            model_name='cultivovertical',
            name='humedad',
        ),
        migrations.RemoveField(
            model_name='cultivovertical',
            name='nivel_ph',
        ),
        migrations.RemoveField(
            model_name='cultivovertical',
            name='temperatura',
        ),
        migrations.AddField(
            model_name='cultivovertical',
            name='abono',
            field=models.CharField(blank=True, max_length=150, null=True),
        ),
        migrations.AddField(
            model_name='cultivovertical',
            name='costo',
            field=models.CharField(blank=True, max_length=50, null=True),
        ),
        migrations.AddField(
            model_name='cultivovertical',
            name='tiempo_cosecha',
            field=models.CharField(blank=True, max_length=100, null=True),
        ),
        migrations.AddField(
            model_name='cultivovertical',
            name='tiempo_siembra',
            field=models.CharField(blank=True, max_length=100, null=True),
        ),
    ]
