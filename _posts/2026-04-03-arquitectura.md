---
layout: default
title: "Arquitectura en capas"
date: 2026-04-03
categories: general
---

<div class="content">
  <h1>{{ page.title }}</h1>

  <p>La idea central es dividir una aplicación en tres áreas lógicas para reducir la carga cognitiva del desarrollador, permitiéndole enfocarse en un solo aspecto del problema a la vez.</p>

  <h2>1. Capa de Presentación (Presentation)</h2>
  <p><strong>Responsabilidad</strong>: Manejar la interacción entre el usuario y el software.</p>
  <p><strong>Funciones</strong>: Renderizar pantallas (HTML, interfaces móviles), manejar solicitudes HTTP, capturar entradas del usuario y mostrar resultados.</p>
  <p><strong>Fundamento</strong>: Al separar la interfaz, se puede cambiar el "look and feel" o añadir múltiples interfaces (una web, una app móvil, una CLI) sin tocar la lógica de negocio. Permite al desarrollador de frontend abstraerse de cómo se calculan o guardan los datos.</p>

  <h2>2. Capa de Dominio (Domain Logic)</h2>
  <p><strong>Responsabilidad</strong>: El "corazón" de la aplicación; contiene las reglas de negocio.</p>
  <p><strong>Funciones</strong>: Realizar cálculos, validaciones de datos basadas en reglas de la empresa y gestionar el flujo de la información. Es donde reside el valor real del software.</p>
  <p><strong>Fundamento</strong>: Es la capa que debería estar más aislada. Separarla permite probar la lógica de negocio (mediante tests unitarios) de forma rápida sin necesidad de levantar una base de datos o una interfaz gráfica. Fowler destaca que el dominio no debería saber "cómo se muestran los datos" ni "dónde se guardan".</p>

  <h2>3. Capa de Datos (Data Access)</h2>
  <p><strong>Responsabilidad</strong>: Gestionar la persistencia de la información y la comunicación con servicios externos.</p>
  <p><strong>Funciones</strong>: Realizar consultas a bases de datos (SQL/NoSQL), interactuar con APIs externas o sistemas de archivos.</p>
  <p><strong>Fundamento</strong>: Centraliza el acceso a datos para que el resto de la aplicación no dependa de una tecnología específica de base de datos. Si la base de datos cambia o se migra a un servicio en la nube, el impacto se limita mayormente a esta capa.</p>

  <h2>¿Por qué utilizar este enfoque?</h2>
  <p>Fowler argumenta tres razones principales para defender esta separación:</p>

  <p><strong>Reducción del alcance de atención (Scope of Attention)</strong>: Es el beneficio más importante. Permite al programador concentrarse en un solo tema (ej. "lógica de negocio") sin distraerse con detalles de persistencia o de UI.</p>

  <p><strong>Sustituibilidad</strong>: Permite cambiar o añadir nuevas interfaces o fuentes de datos sin reescribir la lógica central.</p>

  <p><strong>Testabilidad</strong>: Facilita la creación de pruebas automáticas. Al separar las capas, se pueden usar "dobles de prueba" (mocks/stubs) para probar el dominio sin depender de una base de datos lenta o una interfaz difícil de automatizar.</p>

  <h2>Consideraciones importantes</h2>
  <p><strong>Dependencias</strong>: Generalmente, las dependencias van de arriba hacia abajo: Presentación → Dominio → Datos. Sin embargo, en arquitecturas como la Hexagonal, se busca que el Dominio sea el centro y no dependa de los Datos.</p>

  <p><strong>No son niveles físicos</strong>: Estas capas son divisiones lógicas del código, no necesariamente servidores diferentes. Pueden coexistir en un mismo proceso.</p>

  <p><strong>Modularidad por dominio</strong>: En sistemas grandes, Fowler advierte que no basta con estas tres capas. Es mejor dividir el sistema en "módulos por dominio" (ej. Pedidos, Clientes, Facturación) y, dentro de cada uno de esos módulos, aplicar la división de capas.</p>

  <p><strong>Equipos de trabajo</strong>: Fowler critica la división de equipos por capas (un equipo de solo DB, otro de solo UI). Recomienda equipos multidisciplinarios que puedan navegar por todas las capas para entregar funcionalidades completas.</p>
</div>

