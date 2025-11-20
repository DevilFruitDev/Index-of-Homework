/**
 * Mock Content Sections for Testing Navigation
 * Each section corresponds to a TOC item with matching ID
 */

import React from 'react';

export const MockContent: React.FC = () => {
  return (
    <div className="mock-content max-w-4xl mx-auto p-8 space-y-16">
      {/* Section 1: Definición del proyecto */}
      <section id="definicion-proyecto" className="scroll-mt-8">
        <h1 className="text-4xl font-bold text-gray-900 mb-6 border-b-4 border-blue-500 pb-3">
          1. Definición del proyecto
        </h1>
        <p className="text-lg text-gray-700 leading-relaxed mb-8">
          Plenika es un proyecto integral que busca crear un espacio terapéutico y de bienestar
          que combina la rehabilitación humana con la canina, promoviendo el vínculo entre
          personas y sus mascotas en un ambiente natural y consciente.
        </p>

        {/* Subsection: Ubicación */}
        <div id="ubicacion" className="scroll-mt-8 mb-8 pl-6 border-l-4 border-blue-300">
          <h2 className="text-2xl font-semibold text-gray-800 mb-4">Ubicación</h2>
          <ul className="space-y-2 text-gray-700">
            <li><strong>Dirección:</strong> Circuito Interior 607, Col. Ciudad de los Deportes, CDMX</li>
            <li><strong>Superficie:</strong> 1,890 m² (36 m frente × 55 m profundidad)</li>
            <li><strong>Renta mensual:</strong> $350,000 MXN</li>
            <li><strong>Contrato:</strong> 5 años garantizados</li>
            <li><strong>Uso de suelo:</strong> Comercial</li>
            <li><strong>Accesos:</strong> Calle delantera y trasera</li>
          </ul>
        </div>

        {/* Subsection: Inversión y objetivo */}
        <div id="inversion-objetivo" className="scroll-mt-8 mb-8 pl-6 border-l-4 border-blue-300">
          <h2 className="text-2xl font-semibold text-gray-800 mb-4">Inversión y objetivo del cliente</h2>
          <div className="bg-blue-50 p-6 rounded-lg">
            <ul className="space-y-3 text-gray-700">
              <li><strong>Inversión total:</strong> $50 millones MXN</li>
              <li><strong>Objetivo:</strong> Ganar dinero con propósito social y ambiental</li>
              <li><strong>Enfoque:</strong> Bienestar, medio ambiente, propósito</li>
            </ul>
            <div className="mt-4">
              <p className="font-semibold text-gray-800 mb-2">No negociables del cliente:</p>
              <ul className="list-disc list-inside space-y-1 text-gray-700">
                <li>Evitar alcohol</li>
                <li>Evitar drogas</li>
                <li>Evitar espacios con niños gritando</li>
                <li>Evitar personas con síndrome de Down</li>
              </ul>
            </div>
          </div>
        </div>

        {/* Subsection: Comunidad */}
        <div id="comunidad" className="scroll-mt-8 mb-8 pl-6 border-l-4 border-blue-300">
          <h2 className="text-2xl font-semibold text-gray-800 mb-4">Comunidad</h2>
          <ul className="space-y-2 text-gray-700">
            <li><strong>Nivel socioeconómico:</strong> B, C+, C</li>
            <li><strong>Perfil psicográfico:</strong> Conservadora, familias, adultos mayores</li>
            <li><strong>Características:</strong> Cultura del cuidado de mascotas</li>
          </ul>
        </div>

        {/* Subsection: Zona */}
        <div id="zona" className="scroll-mt-8 mb-8 pl-6 border-l-4 border-blue-300">
          <h2 className="text-2xl font-semibold text-gray-800 mb-4">Zona</h2>
          <div className="grid grid-cols-2 gap-4 text-gray-700">
            <div className="bg-gray-50 p-4 rounded">
              <p className="font-semibold mb-2">Infraestructura:</p>
              <ul className="list-disc list-inside space-y-1">
                <li>Oficinas y edificios de gobierno</li>
                <li>Tránsito vehicular y peatonal</li>
                <li>Áreas verdes</li>
              </ul>
            </div>
            <div className="bg-gray-50 p-4 rounded">
              <p className="font-semibold mb-2">Servicios:</p>
              <ul className="list-disc list-inside space-y-1">
                <li>Escuelas e iglesias</li>
                <li>Restaurantes y bares</li>
                <li>Veterinarios</li>
                <li>Paseo ciclista dominical</li>
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* Section 1.1: Entrevista con el cliente */}
      <section id="entrevista-cliente" className="scroll-mt-8">
        <h1 className="text-4xl font-bold text-gray-900 mb-6 border-b-4 border-green-500 pb-3">
          1.1 Entrevista con el cliente
        </h1>
        <p className="text-lg text-gray-700 leading-relaxed mb-6">
          Durante las entrevistas iniciales con el cliente, se identificaron necesidades y
          expectativas clave para el desarrollo del proyecto Plenika.
        </p>

        <div id="datos-clave-cliente" className="scroll-mt-8 pl-6 border-l-4 border-green-300">
          <h2 className="text-2xl font-semibold text-gray-800 mb-4">Datos clave del cliente</h2>
          <div className="bg-green-50 p-6 rounded-lg space-y-3">
            <p className="text-gray-700">
              <strong>Necesidad principal:</strong> Un espacio terapéutico integral que combine
              bienestar humano y animal
            </p>
            <p className="text-gray-700">
              <strong>Enfoque humano:</strong> Crear experiencias positivas y significativas para
              todos los usuarios
            </p>
            <p className="text-gray-700">
              <strong>Visión:</strong> Desarrollar un espacio con propósito positivo que trascienda
              el simple beneficio económico
            </p>
          </div>
        </div>
      </section>

      {/* Section 1.2: Objetivo general */}
      <section id="objetivo-general" className="scroll-mt-8">
        <h1 className="text-4xl font-bold text-gray-900 mb-6 border-b-4 border-purple-500 pb-3">
          1.2 Objetivo general
        </h1>
        <div className="bg-purple-50 p-8 rounded-lg">
          <p className="text-xl text-gray-800 font-semibold mb-4">
            Diseñar un espacio para servicios integrales terapéuticos enfocado en personas y caninos
          </p>
          <ul className="space-y-3 text-gray-700">
            <li className="flex items-start">
              <span className="text-purple-600 mr-2">✓</span>
              <span>Implementar terapias basadas en evidencia científica</span>
            </li>
            <li className="flex items-start">
              <span className="text-purple-600 mr-2">✓</span>
              <span>Generar satisfacción del cliente para lograr fidelización</span>
            </li>
            <li className="flex items-start">
              <span className="text-purple-600 mr-2">✓</span>
              <span>Desarrollar una propuesta rentable y humana</span>
            </li>
            <li className="flex items-start">
              <span className="text-purple-600 mr-2">✓</span>
              <span>Crear un modelo de negocio sostenible con impacto positivo</span>
            </li>
          </ul>
        </div>
      </section>

      {/* Section 1.3: Manual de Fundamentos */}
      <section id="manual-fundamentos" className="scroll-mt-8">
        <h1 className="text-4xl font-bold text-gray-900 mb-6 border-b-4 border-orange-500 pb-3">
          1.3 Manual de Fundamentos
        </h1>
        <p className="text-lg text-gray-700 leading-relaxed mb-8">
          Los fundamentos de Plenika establecen la identidad, valores y propósito del centro
          integral de salud y movimiento.
        </p>

        <div id="centro-rehabilitacion" className="scroll-mt-8 mb-8 pl-6 border-l-4 border-orange-300">
          <h2 className="text-2xl font-semibold text-gray-800 mb-4">
            1.3.1 Centro de rehabilitación física y bienestar integral
          </h2>
          <div className="bg-orange-50 p-6 rounded-lg">
            <p className="text-2xl font-bold text-orange-700 mb-3">
              Plenika – Centro Integral de Salud y Movimiento
            </p>
            <p className="text-gray-700">
              Nombre oficial de la marca que representa el compromiso con el bienestar integral
              de personas y sus compañeros caninos.
            </p>
          </div>
        </div>

        <div id="origen-significado" className="scroll-mt-8 mb-8 pl-6 border-l-4 border-orange-300">
          <h2 className="text-2xl font-semibold text-gray-800 mb-4">
            1.3.2 Origen y significado
          </h2>
          <div className="space-y-4">
            <p className="text-gray-700">
              <strong>"Plenika"</strong> es una palabra que proviene de <em>plenitud</em>,
              evocando un estado de completitud y satisfacción total.
            </p>
            <div className="bg-gray-100 p-4 rounded">
              <p className="text-gray-700 mb-2"><strong>Significados asociados:</strong></p>
              <ul className="list-disc list-inside space-y-1 text-gray-700">
                <li>Equilibrio perfecto entre cuerpo, mente y espíritu</li>
                <li>Bienestar integral y holístico</li>
                <li>Armonía con el entorno y la naturaleza</li>
              </ul>
            </div>
            <p className="text-gray-700">
              El sufijo <strong>"ika"</strong> agrega modernidad, distinción y un toque
              contemporáneo a la marca.
            </p>
          </div>
        </div>

        <div id="concepto-esencia" className="scroll-mt-8 mb-8 pl-6 border-l-4 border-orange-300">
          <h2 className="text-2xl font-semibold text-gray-800 mb-4">
            1.3.3 Concepto y esencia
          </h2>
          <div className="bg-gradient-to-r from-orange-50 to-yellow-50 p-6 rounded-lg">
            <p className="text-xl text-gray-800 font-semibold mb-3">
              "El camino hacia la plenitud física, mental y emocional"
            </p>
            <p className="text-gray-700">
              Plenika simboliza un viaje de transformación donde cada paso acerca a las personas
              y sus mascotas hacia un estado de bienestar completo, integrando todos los aspectos
              de la salud en un solo lugar.
            </p>
          </div>
        </div>
      </section>

      {/* Section 1.4: ¿Qué es Plenika? */}
      <section id="que-es-plenika" className="scroll-mt-8">
        <h1 className="text-4xl font-bold text-gray-900 mb-6 border-b-4 border-teal-500 pb-3">
          1.4 ¿Qué es Plenika?
        </h1>
        <div className="bg-teal-50 p-8 rounded-lg space-y-6">
          <p className="text-xl text-gray-800 font-semibold">
            Centro integral de rehabilitación física y emocional
          </p>
          <div className="grid md:grid-cols-2 gap-6">
            <div>
              <p className="font-semibold text-gray-800 mb-2">Público objetivo:</p>
              <ul className="list-disc list-inside space-y-1 text-gray-700">
                <li>Niños</li>
                <li>Jóvenes</li>
                <li>Adultos</li>
                <li>Adultos mayores</li>
                <li>Perros de todas las edades</li>
              </ul>
            </div>
            <div>
              <p className="font-semibold text-gray-800 mb-2">Valores fundamentales:</p>
              <ul className="list-disc list-inside space-y-1 text-gray-700">
                <li>Inclusión y diversidad</li>
                <li>Compromiso con el medio ambiente</li>
                <li>Empatía y compasión</li>
                <li>Excelencia en el servicio</li>
              </ul>
            </div>
          </div>
          <p className="text-gray-700 italic border-t pt-4 mt-4">
            Plenika combina la conexión con la naturaleza, el bienestar integral y el fortalecimiento
            del vínculo único entre humanos y animales.
          </p>
        </div>
      </section>

      {/* Section 1.5: ¿Por qué nace el proyecto? */}
      <section id="por-que-nace" className="scroll-mt-8">
        <h1 className="text-4xl font-bold text-gray-900 mb-6 border-b-4 border-indigo-500 pb-3">
          1.5 ¿Por qué nace el proyecto?
        </h1>
        <div className="space-y-6">
          <div className="bg-indigo-50 p-6 rounded-lg">
            <h3 className="text-lg font-semibold text-gray-800 mb-3">Contexto actual</h3>
            <p className="text-gray-700">
              Vivimos en un contexto donde las mascotas, especialmente los perros, se han
              convertido en miembros centrales de la familia. La relación humano-animal ha
              evolucionado significativamente en las últimas décadas.
            </p>
          </div>

          <div className="bg-white border-2 border-indigo-200 p-6 rounded-lg">
            <h3 className="text-lg font-semibold text-gray-800 mb-3">Necesidad identificada</h3>
            <p className="text-gray-700 mb-3">
              Existe una <strong>carencia de espacios</strong> que integren de manera efectiva
              la rehabilitación humana y animal bajo un mismo techo, ofreciendo:
            </p>
            <ul className="list-disc list-inside space-y-2 text-gray-700">
              <li>Servicios terapéuticos profesionales para personas</li>
              <li>Rehabilitación especializada para perros</li>
              <li>Espacios que fomenten el vínculo humano-animal</li>
              <li>Experiencias emocionalmente positivas y transformadoras</li>
            </ul>
          </div>

          <div className="bg-indigo-100 p-6 rounded-lg">
            <p className="text-gray-800 font-semibold text-center">
              Plenika nace como respuesta innovadora a esta necesidad, creando un espacio único
              donde personas y perros pueden sanar y crecer juntos.
            </p>
          </div>
        </div>
      </section>

      {/* Section 1.6: ¿Para qué se desarrolla Plenika? */}
      <section id="para-que-se-desarrolla" className="scroll-mt-8">
        <h1 className="text-4xl font-bold text-gray-900 mb-6 border-b-4 border-pink-500 pb-3">
          1.6 ¿Para qué se desarrolla Plenika?
        </h1>
        <div className="space-y-8">
          <div className="text-center bg-gradient-to-r from-pink-50 to-purple-50 p-8 rounded-lg">
            <p className="text-2xl font-bold text-gray-900 mb-2">
              Generar bienestar integral
            </p>
            <p className="text-xl text-gray-700">
              Restaurar • Reconectar • Revitalizar
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-6">
            <div className="bg-white border-2 border-pink-200 p-6 rounded-lg">
              <div className="text-3xl mb-3">🏃</div>
              <h3 className="text-lg font-semibold text-gray-800 mb-2">Salud Física</h3>
              <p className="text-gray-700">
                Mediante terapias especializadas y contacto directo con la naturaleza,
                promoviendo la recuperación y el bienestar corporal.
              </p>
            </div>

            <div className="bg-white border-2 border-pink-200 p-6 rounded-lg">
              <div className="text-3xl mb-3">🐕</div>
              <h3 className="text-lg font-semibold text-gray-800 mb-2">Vínculo Humano-Perro</h3>
              <p className="text-gray-700">
                Fortalecimiento de la conexión emocional y terapéutica entre personas y
                sus compañeros caninos.
              </p>
            </div>

            <div className="bg-white border-2 border-pink-200 p-6 rounded-lg">
              <div className="text-3xl mb-3">🌱</div>
              <h3 className="text-lg font-semibold text-gray-800 mb-2">Convivencia Consciente</h3>
              <p className="text-gray-700">
                Modelo de convivencia responsable, empática y sostenible con el medio ambiente
                y todos los seres vivos.
              </p>
            </div>
          </div>

          <div className="bg-pink-50 border-l-4 border-pink-500 p-6 rounded">
            <p className="text-gray-800 font-semibold mb-2">Impacto esperado:</p>
            <p className="text-gray-700">
              Plenika aspira a ser un referente en el sector de salud integral, demostrando que
              es posible crear un negocio rentable que también genere un impacto social y
              ambiental positivo, mejorando la calidad de vida de personas y animales.
            </p>
          </div>
        </div>
      </section>
    </div>
  );
};

export default MockContent;
