import base64
from io import BytesIO
from django.db import connection
from rest_framework import status, viewsets
from rest_framework.decorators import api_view
from rest_framework.response import Response
from django.http import JsonResponse
import qrcode
from .models import Bitacora, Cultivos, Gasto, Recoleccion
from .serializers import (
    BitacoraSerializer,
    CultivoSerializer,
    GastoSerializer,
    RecoleccionSerializer,
)

@api_view(['POST'])
def login_view(request):
    usuario = request.data.get('usuario') or request.data.get('username', '')
    password = request.data.get('password') or request.data.get('pass', '')
    usuario = str(usuario).strip()
    password = str(password).strip()
    if not usuario or not password:
        return Response(
            {'error': 'Usuario y contraseña requeridos'},
            status=status.HTTP_400_BAD_REQUEST,
        )

    try:
        with connection.cursor() as cursor:
            cursor.execute(
                'SELECT * FROM usuarios WHERE usuario = %s AND password = %s',
                [usuario, password],
            )
            user = cursor.fetchone()

        if user:
            return Response(
                {'message': 'Login exitoso'}, status=status.HTTP_200_OK
            )
        else:
            return Response(
                {'error': 'Usuario o contraseña incorrectos'},
                status=status.HTTP_400_BAD_REQUEST,
            )
    except Exception as e:
        print('Error en login:', e)
        return Response(
            {'error': 'Error interno en el servidor'},
            status=status.HTTP_500_INTERNAL_SERVER_ERROR,
        )

@api_view(['POST'])
def register_view(request):
    usuario = request.data.get('usuario') or request.data.get('username', '')
    password = request.data.get('password') or request.data.get('pass', '')
    usuario = str(usuario).strip()
    password = str(password).strip()
    if not usuario or not password:
        return Response(
            {'error': 'Usuario y contraseña requeridos'},
            status=status.HTTP_400_BAD_REQUEST,
        )
    try:
        with connection.cursor() as cursor:
            cursor.execute(
                'INSERT INTO usuarios (usuario, password) VALUES (%s, %s)',
                [usuario, password],
            )
        return Response(
            {'message': 'Usuario registrado con éxito'},
            status=status.HTTP_201_CREATED,
        )
    except Exception as e:
        return Response(
            {'error': 'El usuario ya existe o hubo un error al registrar'},
            status=status.HTTP_400_BAD_REQUEST,
        )

@api_view(['PUT', 'POST'])
def recuperar_password(request):
    usuario = request.data.get('usuario') or request.data.get('username', '')
    nuevo_password = request.data.get('password') or request.data.get('pass', '')
    usuario = str(usuario).strip()
    nuevo_password = str(nuevo_password).strip()
    if not usuario or not nuevo_password:
        return Response(
            {'error': 'Usuario y nueva contraseña requeridos'},
            status=status.HTTP_400_BAD_REQUEST,
        )
    try:
        with connection.cursor() as cursor:
            cursor.execute(
                'UPDATE usuarios SET password = %s WHERE usuario = %s',
                [nuevo_password, usuario],
            )
        return Response(
            {'message': 'Contraseña actualizada con éxito'},
            status=status.HTTP_200_OK,
        )
    except Exception as e:
        return Response(
            {'error': 'No se pudo actualizar la contraseña'},
            status=status.HTTP_400_BAD_REQUEST,
        )

@api_view(['POST'])
def ai_assistant_view(request):
    pregunta = request.data.get('pregunta', '')
    pregunta_lower = str(pregunta).lower()
    if 'cultivo' in pregunta_lower:
        respuesta = (
            'Para gestionar cultivos puedes ir al apartado de Cultivos, donde'
            ' puedes agregar, ver estados o dar de baja.'
        )
    elif 'gasto' in pregunta_lower:
        respuesta = (
            'En el módulo de Gastos puedes llevar el control de insumos,'
            ' herramientas, fertilizantes y plagas.'
        )
    elif 'recoleccion' in pregunta_lower or 'ganancia' in pregunta_lower:
        respuesta = (
            'El apartado de Recolección te permite registrar la cosecha obtenida'
            ' y calcular las ganancias totales.'
        )
    else:
        respuesta = (
            'Hola, soy tu asistente virtual del sistema agrícola. ¿En qué te'
            ' puedo ayudar hoy? Pregúntame sobre cultivos, gastos o recolecciones.'
        )
    return Response({'respuesta': respuesta}, status=status.HTTP_200_OK)

@api_view(['GET'])
def obtener_qr_view(request):
    url_sistema = "http://192.168.0.129:3000/"
    
    qr = qrcode.QRCode(
        version=1,
        error_correction=qrcode.constants.ERROR_CORRECT_L,
        box_size=10,
        border=2,
    )
    qr.add_data(url_sistema)
    qr.make(fit=True)
    print("\n--- ESCANEA ESTE QR DESDE TU CELULAR ---")
    qr.print_ascii(invert=True)
    print("----------------------------------------\n")

    img = qr.make_image(fill_color="#164e3b", back_color="#ffffff")
    buffer = BytesIO()
    img.save(buffer, format="PNG")
    qr_base64 = base64.b64encode(buffer.getvalue()).decode("utf-8")
    
    return JsonResponse({"qr_code": f"data:image/png;base64,{qr_base64}"})

class CultivoViewSet(viewsets.ModelViewSet):
    queryset = Cultivos.objects.all()
    serializer_class = CultivoSerializer

class BitacoraViewSet(viewsets.ModelViewSet):
    queryset = Bitacora.objects.all()
    serializer_class = BitacoraSerializer

class GastoViewSet(viewsets.ModelViewSet):
    queryset = Gasto.objects.all()
    serializer_class = GastoSerializer

class RecoleccionViewSet(viewsets.ModelViewSet):
    queryset = Recoleccion.objects.all()
    serializer_class = RecoleccionSerializer