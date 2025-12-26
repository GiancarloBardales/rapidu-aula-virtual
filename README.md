# Rapidu • Aula Virtual PRO (contenido propio)

Incluye:
- Login demo
- Panel izquierdo tipo NetAcad
- Cursos completos con módulos/lecciones
- Progreso por lección + barra de progreso
- Evaluaciones (quiz/examen) con # preguntas, tiempo y nota mínima
- Certificado imprimible cuando el curso llega a 100%

## Ejecutar (Windows)
```bash
npm install
npm run dev
```
Abrir: http://localhost:3000

## Credenciales demo
- Email: armando.paredes@rapidu.com
- Password: demo123

## Editar contenido
- Cursos: `data/courses.json`
- Progreso y perfil: LocalStorage (frontend demo)

## Certificados
- Se habilitan automáticamente al 100% de progreso del curso.
- Se imprimen / guardan como PDF desde el navegador (Ctrl+P).
