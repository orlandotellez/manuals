# 10. Análisis de Direcciones IPv4 (Ejercicios Guiados)

Este no es un manual para leer de corrido: es un cuaderno de ejercicios. Vas a sentarte con lápiz y papel, vas a tomar nueve direcciones IPv4 y, para cada una, vas a sacar siempre los mismos seis datos: la notación, la máscara, la dirección de red, el broadcast, la cantidad de hosts y el rango de hosts.

La diferencia con un libro de teoría es simple: acá no alcanza con leer y decir "sí, tiene sentido". Tenés que tapar la respuesta, resolver el ejercicio y llegar solo al mismo número.

Por eso el orden es siempre el mismo: primero el método, después el ejemplo resuelto, después el ejercicio con la respuesta a un costado.

### ¿Qué problema resuelve todo esto?

Una computadora tiene una dirección IPv4 y una máscara. Con esos dos datos y nada más podés contestar preguntas que en el trabajo aparecen todo el tiempo. Pensá en la dirección como el domicilio de una casa y en la máscara como el mapa del barrio: con esas dos cosas ya sabés quién es vecino de quién.

- ¿Este equipo puede hablar con aquel, o hace falta un router en el medio?
- ¿Qué direcciones puedo darle a los demás equipos de esta red sin pisar la mía?
- ¿Cuál es la última dirección de la red, esa que el switch usa para hablarle a todos?
- ¿Cuántos equipos entran acá? ¿Alcanza para la oficina entera?

Todo eso sale de una cuenta de treinta segundos. El problema es que casi nadie enseña la cuenta: te enseñan la definición de máscara y te mandan a producir. Este manual es la cuenta, paso por paso, dicha en voz alta, nueve veces.

### La analogía que vamos a usar todo el tiempo

Imaginate un edificio con varios pisos. La **dirección IPv4** es el domicilio completo: calle, número, piso y departamento. La **máscara de subred** te dice dónde termina la calle y dónde empieza el departamento.

Sobre esa imagen se construye todo lo demás:

- La primera dirección del barrio, la del portón, es la **dirección de red**.
- La última, el altavoz del consorcio, es el **broadcast**: un mensaje que sale por ahí le llega a todos los vecinos.
- Las del medio son los **hosts utilizables**: los departamentos de verdad, donde vive gente.

Nadie vive en el portón ni en el altavoz. Por eso a la cuenta total siempre se le restan dos.

---

## Índice

> **En simple:** este es el mapa del cuaderno. Cada línea te lleva a un capítulo, y los capítulos están en el orden en que conviene leerlos.

- [Qué necesitás tener fresco](#1-qué-necesitás-tener-fresco)
- [La caja de herramientas: binario rápido](#2-la-caja-de-herramientas-binario-rápido)
- [El método en 6 pasos](#3-el-método-en-6-pasos)
- [El atajo de los profesionales: la regla del bloque](#4-el-atajo-de-los-profesionales-la-regla-del-bloque)
- [La tabla de ejercicios](#5-la-tabla-de-ejercicios)
- [Soluciones paso a paso](#6-soluciones-paso-a-paso)
- [Tabla consolidada](#7-tabla-consolidada)
- [Errores comunes](#8-errores-comunes)
- [Ejercicios para practicar solo](#9-ejercicios-para-practicar-solo)
- [Resumen de fórmulas](#10-resumen-de-fórmulas)
- [Comprobá lo que aprendiste](#11-comprobá-lo-que-aprendiste)
- [Glosario](#12-glosario)
- [Resumen en 10 puntos](#13-resumen-en-10-puntos)

### Para llevar

- Si es tu primera vez, leé en orden del 1 al 8.
- Si ya conocés el método, andá directo al 5 y volvé al 3 cuando algo no te cierre.
- Los capítulos 9 y 11 son para practicar con la respuesta tapada.

---

## 1. Qué necesitás tener fresco

> **En simple:** todo el manual sale de una sola idea. La dirección IP tiene una parte de red y una parte de host, y la máscara marca dónde está el corte.

Este manual es pura práctica: agarramos direcciones IPv4 y les sacamos la **red**, el **broadcast** y el **rango de hosts**. Es el análisis que un profesional hace mil veces en su vida. La buena noticia: todo se reduce a UNA idea.

### La idea madre

Pensá en un barrio con casas numeradas. Cada casa tiene barrio y número. Con la dirección IP pasa lo mismo.

> **La idea madre:** una dirección IP tiene dos partes. La **red** (el barrio) y el **host** (la casa). La **máscara** marca dónde termina una y empieza la otra.
>
> Si los bits de host quedan todos en `0`, sale la **dirección de red**. Si quedan todos en `1`, sale el **broadcast**. Lo que queda en el medio son los **hosts utilizables**.

Tres datos que van a aparecer en cada ejercicio:

- El **prefijo** `/n` dice cuántos bits son de red. Un `/24` son 24 bits de red y 8 de host.
- **Cuantos más bits de red, menos hosts** puede haber, y al revés.
- Los hosts utilizables son siempre `2^bits de host − 2`: se descuentan la red y el broadcast.

### El vocabulario mínimo, en criollo

Antes de arrancar, seis palabras. Si no tenés claras estas seis, los ejercicios se vuelven memorización y no se te quedan.

**IP** son las siglas de *Internet Protocol*, Protocolo de Internet: el conjunto de reglas con las que las computadoras se mandan paquetes. Una **dirección IP** es el número que identifica a cada equipo en esa conversación. Es como el remitente y el destinatario de una carta.

En internet nadie escribe su dirección a mano: te la da un proveedor o un servidor de **DHCP**, el servicio que reparte direcciones como el acomodador que te asigna la mesa al entrar. Pero en una red interna, configurarla bien o mal está en tus manos. Ahí es donde duele.

**IPv4** es la versión 4 de ese protocolo. Su dirección son 32 bits escritos como cuatro números separados por puntos. Cada uno de esos números se llama **octeto**, porque son exactamente 8 bits. Por eso cada octeto va de 0 a 255: con ocho bits no hay forma de escribir 256.

**Máscara de subred**: otro número de 32 bits, siempre con unos a la izquierda y ceros a la derecha. Su único trabajo es decir "hasta acá llega la red". Es la línea que separa el barrio del número de casa. Una máscara típica es `255.255.255.0`.

**Prefijo** o **CIDR**: la forma corta de escribir la máscara. *CIDR* viene de *Classless Inter-Domain Routing*, enrutamiento sin clases, la notación que reemplazó a las viejas clases A, B y C.

En vez de escribir `255.255.255.0` escribís `/24`, que se lee "veinticuatro bits de red". Las dos cosas son lo mismo, y en los ejercicios vas a pasar de una a la otra todo el tiempo.

**Host**: cualquier equipo que tiene dirección y no es infraestructura de la red. Una PC, una impresora, una cámara, o la pata de un router (el aparato que une dos redes) que da a la **LAN**, la red local de tu casa u oficina. En estos ejercicios, "host" es sinónimo de "lugar donde puede ir una dirección utilizable".

**Broadcast**: la dirección con la que se le habla a todos los hosts de la subred a la vez. Es el altavoz del consorcio: un mensaje dirigido ahí lo recibe todo el barrio. Hay uno por subred, siempre es la última dirección, y por eso no se le puede asignar a un equipo.

### Para llevar

- Una dirección IP se parte en red y host, y la máscara marca dónde está el corte.
- Bits de host en `0` dan la red; bits de host en `1` dan el broadcast.
- Los hosts utilizables son `2^bits de host − 2`: se descartan red y broadcast.
- Un `/n` es la forma corta de la máscara y dice cuántos bits son de red.
- Con seis palabras del vocabulario ya podés empezar a resolver ejercicios.

---

## 2. La caja de herramientas: binario rápido

> **En simple:** el análisis de subredes se hace en binario. Y en binario cada posición vale 128, 64, 32, 16, 8, 4, 2 o 1, y solo puede estar encendida o apagada.

El análisis de subredes se hace EN BINARIO, no en decimal. Suena feo y no lo es: la única herramienta que necesitás es una fila de ocho números.

### La fila de ocho números

```
 128   64   32   16    8    4    2    1   ← valor de cada posición
```

Hay ocho columnas porque un octeto tiene ocho bits. Cada columna tiene un valor fijo, y esos valores son las potencias de dos, de la más grande a la más chica.

La flecha de la derecha es solo una anotación: te recuerda que esos números son el valor de cada posición, no datos de una red.

Pensá en ocho interruptores de luz, uno por columna. La regla es una sola: **cada posición está encendida o apagada**. Un bit vale `1` y aporta su valor; o vale `0` y no aporta nada. No hay medios bits ni valores intermedios.

Si memorizás esa fila de ocho números, ya tenés el 80 % del manual resuelto. Todo lo demás es sumar.

### De binario a decimal, en voz alta

Para convertir un número, sumá los valores de las posiciones que tienen `1`:

```
  1    0    1    1    0    0    0    0   = 128 + 32 + 16 = 176
```

La cuenta hecha en voz alta, posición por posición:

1. La primera posición vale 128 y está encendida: sumamos 128.
2. La segunda (64) está apagada: no suma.
3. La tercera (32) está encendida: 128 + 32 = 160.
4. La cuarta (16) está encendida: 160 + 16 = 176.
5. Las cuatro últimas (8, 4, 2, 1) están apagadas: no suman nada.

Total: **176**. Ese es el valor decimal del octeto `10110000`.

### La lista que conviene saber de memoria

Y ojo con estos valores, que aparecen en TODOS los ejercicios:

```
00000000 = 0       10000000 = 128       11000000 = 192
11100000 = 224      11110000 = 240       11111000 = 248
11111100 = 252      11111111 = 255
```

Esa lista es la máscara del cuarto octeto de `/24` a `/32`: `0` es `/24`, `128` es `/25`, `192` es `/26`, `224` es `/27`, `240` es `/28`, `248` es `/29`, `252` es `/30` y `255` es `/32`. Si la memorizás, la mitad del trabajo ya está.

Leela con cuidado, porque acá se concentra el 90 % de los errores de todo el mundo. Cada línea trae un patrón de bits y su valor decimal:

| Línea | Qué ves |
|-------|---------|
| Primera | el octeto todo en cero (0), después un solo uno a la izquierda (128) y después dos unos (192) |
| Segunda | tres unos (224), cuatro unos (240), cinco unos (248) |
| Tercera | seis unos (252) y los ocho unos (255) |

Mirá la forma: **los unos siempre entran por la izquierda y son consecutivos**. Nunca vas a ver `11010000` en una máscara. Si en tu cuenta aparece un cero en el medio de los unos, no es una máscara: es un error.

### De decimal a binario a mano, sin calculadora

El camino largo es el que sirve para aprender, y es el que vas a usar los primeros días. Se hace restando potencias de dos, de mayor a menor:

1. ¿Entra 128 en el número? Si sí, escribís `1` y restás 128. Si no, escribís `0`.
2. Repetís con 64, 32, 16, 8, 4, 2, 1.
3. Cuando el resto llega a 0, todas las posiciones que quedan son ceros.

Probemos con 227, que aparece en el ejercicio 3:

- 128 entra: `1`, resto 99.
- 64 entra: `1`, resto 35.
- 32 entra: `1`, resto 3.
- 16 no entra: `0`.
- 8 no entra: `0`.
- 4 no entra: `0`.
- 2 entra: `1`, resto 1.
- 1 entra: `1`, resto 0.

Resultado: `11100011`. Comprobación: 128 + 64 + 32 + 2 + 1 = 227. Listo.

El mismo método con 117, del ejercicio 6:

- 128 no entra: `0`.
- 64 entra: `1`, resto 53.
- 32 entra: `1`, resto 21.
- 16 entra: `1`, resto 5.
- 8 no entra: `0`.
- 4 entra: `1`, resto 1.
- 2 no entra: `0`.
- 1 entra: `1`, resto 0.

Resultado: `01110101`. Comprobación: 64 + 32 + 16 + 4 + 1 = 117.

### El error de binario que arruina todo

Hay tres valores que se confunden siempre, y conviene decirlos juntos antes de que aparezcan:

- `11111111` = **255** (ocho unos).
- `11111110` = **254** (siete unos y un cero al final).
- `11111100` = **252** (seis unos y dos ceros).

La diferencia entre 255 y 254 es un solo bit, y cambia la máscara entera. Cuando escribas una máscara, contá los unos: tienen que ser exactamente los del prefijo. Si el prefijo es `/26`, tiene que haber 26 unos, ninguno con un cero en el medio.

### Para llevar

- Ocho posiciones por octeto: 128, 64, 32, 16, 8, 4, 2 y 1. Cada bit está encendido o apagado.
- De binario a decimal: sumás los valores de las posiciones encendidas.
- De decimal a binario: restás potencias de dos, de mayor a menor.
- Las máscaras llevan los unos consecutivos desde la izquierda: nunca `11010000`.

---

## 3. El método en 6 pasos

> **En simple:** son seis pasos, siempre en el mismo orden. Con eso resolvés cualquier dirección, sin excepción.

### El procedimiento completo

Antes de la tabla, la idea en una frase: primero leés el prefijo, después dibujás la notación, después armás la máscara, y con ese corte sacás la red, el broadcast y el rango.

| Paso | Qué hacés | Resultado |
|------|-----------|-----------|
| 1 | Leé el prefijo `/n` | Bits de red (n) y bits de host (h = 32 − n) |
| 2 | Escribí la **notación** N/n/H/h | La "radiografía" de la dirección |
| 3 | Poné `n` unos consecutivos y pasalo a decimal | Máscara de subred |
| 4 | Poné todos los bits de host en `0` | Dirección de red |
| 5 | Poné todos los bits de host en `1` | Dirección de broadcast |
| 6 | Sumá 1 a la red y restá 1 al broadcast | Rango de hosts (y cant. = 2^h − 2) |

Esta tabla es el corazón del manual: es el procedimiento completo en seis renglones. Cada fila te dice qué hacés y qué obtenés, y las seis se hacen siempre en ese orden, sin saltear ninguna.

### Paso por paso, en palabras

**Fila 1 — el prefijo.** Leés el número que va después de la barra y lo restás de 32. Si el prefijo es `/26`, tenés 26 bits de red y 32 − 26 = 6 bits de host.

Ese 6 es el número más importante de todo el ejercicio: de él salen el tamaño del bloque y la cantidad de hosts.

**Fila 2 — la notación.** Traducís el prefijo a una "radiografía" hecha de letras. No es un adorno: te obliga a ver en qué octeto cae el corte. Lo vemos en detalle en el próximo apartado.

**Fila 3 — la máscara.** Escribís `n` unos seguidos y rellenás con ceros hasta llegar a 32 bits. Agrupás de a ocho y convertís cada grupo a decimal. Para `/26` son 26 unos: `11111111.11111111.11111111.11000000`, o sea `255.255.255.192`.

**Fila 4 — la red.** Tomás la dirección original, dejás intactos los bits de red y ponés en `0` todos los bits de host. Eso es la primera dirección de la subred: el portón del barrio.

**Fila 5 — el broadcast.** Mismo corte, pero los bits de host van todos en `1`. Eso es la última dirección de la subred: el altavoz del consorcio.

**Fila 6 — el rango.** Sumás 1 a la red y restás 1 al broadcast. Ese par de números es lo que podés repartir entre equipos, y la cantidad sale de la cuenta `2^h − 2`.

Un detalle que parece cosmético y no lo es: **los pasos 4 y 5 usan el mismo corte**. Si en el paso 4 te quedaste con tres bits de red, en el paso 5 también son tres. Cuando la red y el broadcast no comparten el corte, uno de los dos está mal, siempre.

### La notación N/n/H/h

Se usa para "ver" la división de un vistazo. Es un alfabeto de cuatro letras y nada más:

| Símbolo | Significado |
|---------|-------------|
| `N` | Un octeto COMPLETO de red (8 bits) |
| `n` | Un bit individual de red |
| `H` | Un octeto COMPLETO de host (8 bits) |
| `h` | Un bit individual de host |

La lógica es simple: la letra mayúscula representa un octeto entero (ocho bits del mismo tipo) y la minúscula, un bit suelto. `N` es un octeto que es todo red; `n` es un bit de red dentro de un octeto mezclado. Lo mismo con `H` y `h` del lado del host.

Para qué sirve: cuando escribís la notación, contás los bits sin darte cuenta. Si tu notación suma el prefijo, el corte está bien. Si no suma, te equivocaste de octeto. Ese control gratuito es la razón por la que este paso existe.

Los puntos separan octetos reales. Dentro de un octeto que mezcla red y host, los `n` y `h` se escriben juntos, sin punto.

```
/24  →  N.N.N.H         (los 3 primeros octetos son red, el último es host)
/26  →  N.N.N.nnhhhhhh  (2 bits de red + 6 de host en el 4º octeto)
/23  →  N.N.nnnnnnnh.H  (7 bits de red + 1 de host en el 3er octeto, y el 4º completo de host)
```

Leé los tres ejemplos con el alfabeto al lado:

| Prefijo | Qué hay en la notación | Cuenta |
|---------|------------------------|--------|
| `/24` | tres `N` completos y un `H` completo | 8 + 8 + 8 = 24 de red, 8 de host |
| `/26` | tres `N` (24) y en el cuarto dos `n` más seis `h` | 24 + 2 = 26 de red, 6 de host |
| `/23` | dos `N` (16), en el tercero siete `n` y una `h`, y el cuarto `H` entero | 16 + 7 = 23 de red, 1 + 8 = 9 de host |

El `/23` es el que más confunde, así que lo repetimos: en un `/23` el corte **no** cae en el cuarto octeto, cae en el tercero. Por eso el cuarto octeto es todo host (`H`, mayúscula). Si escribís `N.N.N.hhhhhhhh` para un `/23`, te están sobrando bits: esa notación suma 24 de red, no 23.

### Ejemplo guiado, completo: 209.165.202.140/27

Antes de los nueve ejercicios, resolvemos uno entero juntos. Este ejemplo es el que vas a imitar en todos los demás, y la dirección es la misma que después aparece como ejercicio 8: si te sale ahora, después lo resolvés solo en dos minutos.

| Paso | Cuenta | Resultado |
|------|--------|-----------|
| 1 | `/27` → 32 − 27 | 27 bits de red, **5 bits de host** |
| 2 | 27 = 24 + 3 | `N.N.N.nnnhhhhh` |
| 3 | 27 unos | `11111111.11111111.11111111.11100000` = `255.255.255.224` |
| 4 | 140 = `10001100`, host en 0 | red `209.165.202.128` |
| 5 | los 5 bits de host en 1 | broadcast `209.165.202.159` |
| 6 | red + 1 … broadcast − 1 | `209.165.202.129` a `209.165.202.158` (30 hosts) |

Esa tabla es el resumen. Ahora la misma cuenta, paso por paso y en voz alta.

**Paso 1 — Prefijo.** `/27` → 27 bits de red, h = 32 − 27 = **5 bits de host**.

La resta 32 − 27 es la única cuenta del paso. Cinco bits de host quieren decir bloque de 2⁵ = 32 direcciones y 30 hosts utilizables. Ya sabemos el tamaño antes de tocar la dirección.

**Paso 2 — Notación.** 27 = 3 octetos completos (24) + 3 bits en el cuarto octeto. El cuarto queda de 3 bits de red + 5 de host:

```
N.N.N.nnnhhhhh
```

Contá las letras: tres `N` son 24 bits, tres `n` son 3, total 27. Y cinco `h` cierran el octeto: 3 + 5 = 8. La notación cierra por los dos lados: suma el prefijo y completa el octeto.

**Paso 3 — Máscara.** 27 unos:

```
11111111.11111111.11111111.11100000  =  255.255.255.224
```

Los primeros tres octetos son ocho unos cada uno: 255, 255 y 255. El cuarto tiene tres unos y cinco ceros, o sea `11100000`. Ese patrón está en la lista de memoria del capítulo 2 y vale **224**. Y si contás los unos de la máscara te dan 27, igual que el prefijo.

**Paso 4 — Dirección de red.** Poné los 5 bits de host en `0`. El cuarto octeto de la IP (140) es `10001100`: 128 + 8 + 4 = 140.

Los tres primeros bits (`100`) son de red y no se tocan nunca. Los cinco últimos (`01100`) se apagan: `00000`. El octeto queda `10000000`, con un solo uno en la posición de 128. Los otros tres octetos también son de red, así que quedan tal cual: 209, 165 y 202.

```
10000000 = 128   →   red = 209.165.202.128
```

**Paso 5 — Broadcast.** Mismos 3 bits de red, pero ahora los 5 bits de host van en `1`: `100` + `11111` = `10011111`. Sumamos las posiciones encendidas: 128 + 16 + 8 + 4 + 2 + 1 = 159.

```
10011111 = 159   →   broadcast = 209.165.202.159
```

Mirá lo que pasó entre el paso 4 y el paso 5: el octeto pasó de 128 a 159. La diferencia es 31, que es exactamente el bloque menos uno (32 − 1). Esa es la forma rápida de chequear el broadcast: red + bloque − 1.

**Paso 6 — Rango.** De red + 1 a broadcast − 1:

```
Primer host:    209.165.202.129
Último host:    209.165.202.158
Cantidad: 2⁵ − 2 = 30 hosts
```

El primer host es la red más uno: 128 + 1 = 129. El último es el broadcast menos uno: 159 − 1 = 158. Y la cantidad es 2⁵ − 2 = 32 − 2 = 30. Si contás de 129 a 158 inclusive te dan 30 números: 158 − 129 + 1 = 30. La cuenta cierra por los tres lados.

> **Verificación rápida:** 140 cae entre 129 y 158 → la IP original vive en esta subred. Si la IP no cayera en el rango, hay un error en la cuenta.

Fijate que la verificación no es un trámite: es el único control de calidad del método. Vos partiste de la dirección 140 y llegaste a un rango que va de 129 a 158.

Si el 140 no está adentro, alguna de las seis cuentas está mal y hay que volver. En los nueve ejercicios que siguen, esta línea de control se repite siempre.

### Para llevar

- Seis pasos fijos: prefijo, notación, máscara, red, broadcast y rango.
- El paso 1 te da los bits de host; de ahí salen el bloque y la cantidad de hosts.
- La notación `N/n/H/h` es tu control gratuito: suma el prefijo y completa los octetos.
- Red y broadcast usan el mismo corte; el rango va de red + 1 a broadcast − 1.
- Si la IP original no cae en el rango, hay un error y se vuelve al paso 1.

---

## 4. El atajo de los profesionales: la regla del bloque

> **En simple:** el bloque es el tamaño de la subred. Si sabés el bloque, la red sale con una división y el broadcast con una suma.

Para no convertir a binario en cada ejercicio existe el atajo que usa todo el mundo. Antes de las fórmulas, la imagen: pensá en una ruta con paradas cada tantos kilómetros. La subred es el tramo entre dos paradas y el bloque es el largo del tramo.

### Las dos fórmulas del bloque

> **Tamaño del bloque = 2^(bits de host)** — el número total de direcciones de la subred. Y en el octeto donde cae el límite, las subredes saltan de a ese valor.

Cuando el límite está en el cuarto octeto hay una segunda versión, más rápida todavía:

> **Bloque = 256 − valor del cuarto octeto de la máscara.**

| Prefijo | Cuarto octeto | Cuenta | Bloque |
|:---:|:---:|:---:|:---:|
| `/28` | 240 | 256 − 240 | **16** |
| `/26` | 192 | 256 − 192 | **64** |

Las dos fórmulas dan lo mismo. Elegí la que te resulte más cómoda.

### Por qué funcionan

Una fórmula que no se entiende se olvida el lunes. Un bloque es un pedazo de la recta de direcciones.

- Si tenés 8 bits de host, el pedazo mide 2⁸ = 256 direcciones: la subred entera.
- Si tenés 4 bits de host, el pedazo mide 2⁴ = 16.
- **Cada bit de host que perdés parte el pedazo en dos**, así que el bloque se hace la mitad.

La segunda fórmula es la misma cuenta vista desde la máscara. Si el cuarto octeto de la máscara vale 240, eso son cuatro unos y cuatro ceros: cuatro bits de host, o sea 2⁴ = 16. Y 256 − 240 = 16.

La resta funciona porque 256 es el tamaño del octeto completo y la máscara te dice cuánto ya está ocupado por la red.

### Cómo se usa, en tres líneas

Dividís el octeto relevante de la IP por el bloque, truncás (te quedás con la parte entera) y multiplicás de nuevo:

```
192.168.28.45/28   →  bloque 16
45 ÷ 16 = 2 (truncado)   →   2 × 16 = 32
Red = 192.168.28.32      →  Broadcast = 32 + 16 − 1 = 47 → 192.168.28.47
```

Leé las tres líneas en orden, porque ahí está el atajo completo:

1. La primera línea identifica el caso: la dirección es `.45` y el bloque es 16.
2. La segunda hace la cuenta clave: 45 dividido 16 da 2,8125, y **truncamos**, o sea nos quedamos con el 2 y tiramos los decimales. Multiplicamos 2 × 16 = 32, que es el múltiplo de 16 inmediatamente menor o igual a 45.
3. La tercera usa ese 32 como red y le suma el bloque menos uno: 32 + 16 − 1 = 47.

¿Por qué se trunca y no se redondea? Porque las subredes son bloques fijos que arrancan en múltiplos del tamaño. La dirección 45 no está "más cerca" de 48: está **dentro** del bloque que empieza en 32 y termina en 47. Redondear hacia arriba te pondría en otra subred, que es exactamente el error que hay que evitar.

El atajo tiene un requisito: saber en qué octeto cae el corte. Si el prefijo es mayor que 24, es el cuarto; si está entre 16 y 24, es el tercero. Ese octeto tiene nombre: **octeto interesante**, el único donde la máscara no es ni 0 ni 255. La resta `256 − máscara` solo vale ahí.

### La tabla completa de bloques

Memorizá la que uses seguido.

| Prefijo | Bits de host | Hosts utilizables | Total de direcciones (bloque) | Dónde salta |
|:-------:|:------------:|:-----------------:|:-----------------------------:|-------------|
| /24 | 8 | 254 | 256 | 4º octeto entero |
| /25 | 7 | 126 | 128 | 4º octeto, de a 128 |
| /26 | 6 | 62 | 64 | 4º octeto, de a 64 |
| /27 | 5 | 30 | 32 | 4º octeto, de a 32 |
| /28 | 4 | 14 | 16 | 4º octeto, de a 16 |
| /29 | 3 | 6 | 8 | 4º octeto, de a 8 |
| /30 | 2 | 2 | 4 | 4º octeto, de a 4 |
| /23 | 9 | 510 | 512 | 3er octeto, de a 2 |
| /22 | 10 | 1.022 | 1.024 | 3er octeto, de a 4 |
| /21 | 11 | 2.046 | 2.048 | 3er octeto, de a 8 |
| /20 | 12 | 4.094 | 4.096 | 3er octeto, de a 16 |
| /19 | 13 | 8.190 | 8.192 | 3er octeto, de a 32 |
| /18 | 14 | 16.382 | 16.384 | 3er octeto, de a 64 |

Esta tabla es la versión de consulta rápida de todo el capítulo. Leé las columnas en orden, porque cada una alimenta a la siguiente:

- **Prefijo**: el `/n` de la dirección, la puerta de entrada a la tabla.
- **Bits de host**: `32 − prefijo`. Es la columna que usás para la cuenta de hosts.
- **Hosts utilizables**: `2^(bits de host) − 2`. Los dos que se restan son la red y el broadcast.
- **Total de direcciones (bloque)**: `2^(bits de host)`, sin restar nada. Es el tamaño del pedazo.
- **Dónde salta**: en qué octeto cae el corte y de cuánto es el salto entre subredes consecutivas.

Fijate el patrón: **cada bit de host que perdés, duplicás el bloque**. Y en los prefijos altos (de `/24` para abajo), "dónde salta" te dice en qué octeto trabajás con la división.

Dos filas para mirar con atención, porque son las que más se usan en la vida real:

- **`/30`**: bloque de 4, dos hosts. Es el tamaño clásico de un enlace punto a punto entre dos routers: un cable, dos puntas, ni un equipo más.
- **`/28`**: bloque de 16, catorce hosts. Es el tamaño típico de una subred chica dentro de una empresa.

### Para llevar

- El bloque es el total de direcciones de la subred: `2^(bits de host)`.
- En el cuarto octeto se calcula más rápido: `256 − octeto de la máscara`.
- La red sale de dividir el octeto interesante por el bloque, truncar y multiplicar.
- El broadcast es red + bloque − 1; el rango, de red + 1 a broadcast − 1.
- Se trunca siempre, nunca se redondea: las subredes arrancan en múltiplos del bloque.

---

## 5. La tabla de ejercicios

> **En simple:** acá empieza la práctica. Nueve direcciones y seis datos para cada una.

Analizá las 9 direcciones de esta tabla. Cada una te pide los mismos 6 datos:

| # | Dirección IP/Prefijo | Notación Red/Host | Máscara de Subred | Dirección de Red | Dirección de Broadcast | Hosts Utilizables | Rango de Hosts |
|---|----------------------|-------------------|-------------------|------------------|-----------------------|:-:|----------------|
| 1 | 192.168.10.10/24 | ? | ? | ? | ? | ? | ? |
| 2 | 10.101.99.17/23 | ? | ? | ? | ? | ? | ? |
| 3 | 209.165.200.227/27 | ? | ? | ? | ? | ? | ? |
| 4 | 172.31.45.252/24 | ? | ? | ? | ? | ? | ? |
| 5 | 10.1.8.200/26 | ? | ? | ? | ? | ? | ? |
| 6 | 172.16.117.77/20 | ? | ? | ? | ? | ? | ? |
| 7 | 10.1.1.101/25 | ? | ? | ? | ? | ? | ? |
| 8 | 209.165.202.140/27 | ? | ? | ? | ? | ? | ? |
| 9 | 192.168.28.45/28 | ? | ? | ? | ? | ? | ? |

**Hacelo vos primero con 1, 4 y 5** (los tres caen en el cuarto octeto: son los más fáciles). Después mirá las soluciones y recién ahí encará los que cruzan el tercer octeto.

Las columnas de la tabla son, una por una, los seis datos del método más el identificador:

- **#**: el número del ejercicio, el mismo que vas a buscar en el capítulo 6.
- **Dirección IP/Prefijo**: el dato de entrada, lo único que te dan.
- **Notación Red/Host**: la radiografía del paso 2, con letras `N`, `n`, `H`, `h`.
- **Máscara de Subred**: el resultado del paso 3 en decimal.
- **Dirección de Red**: el paso 4.
- **Dirección de Broadcast**: el paso 5.
- **Hosts Utilizables**: la cantidad `2^h − 2`, no la lista de direcciones.
- **Rango de Hosts**: el par primero–último del paso 6, escrito como "desde – hasta".

### Cómo practicar sin hacer trampa

El manual está pensado para que lo uses con la mano encima de la respuesta. Son tres reglas simples:

1. **Elegí el ejercicio, tapá todo lo que sigue y escribí los seis datos.** No importa si tardás cinco minutos: importa que llegues sin mirar.
2. **Verificá con la regla de oro**: la IP original tiene que estar entre el primer y el último host. Si no está, no sigas: volvé al paso 1.
3. **Recién ahí destapá.** Si acertaste, pasá al siguiente. Si fallaste, buscá en qué paso te fuiste, no "la respuesta correcta".

Un error corregido en el paso 3 vale más que cinco ejercicios copiados.

### Para llevar

- Son nueve ejercicios y siempre los mismos seis datos.
- Empezá por el 1, el 4 y el 5: son los que caen en el cuarto octeto.
- Tapá la solución, resolvé y recién después compará.
- Si te equivocaste, buscá el paso: el error vive en un paso concreto.

---

## 6. Soluciones paso a paso

> **En simple:** acá está cada ejercicio resuelto con la cuenta a la vista. Leelo con lápiz y papel al lado, no de corrido.

> **Regla de oro de la verificación:** en cada respuesta, la IP original TIENE que estar entre el primer y el último host. Si no está, hay un error.

Cada solución tiene la misma estructura, para que puedas comparar tus cuentas con las del manual sin perderte: qué te piden, los seis pasos numerados con la aritmética a la vista, la verificación y la respuesta en una sola línea. La línea final es la que tenés que poder escribir de memoria cuando termines el capítulo.

### Solución 1: 192.168.10.10/24

**Qué te piden y por qué.** Te dan una dirección privada de las más comunes que existen y te piden los seis datos. Es el caso base: si entendés este, entendés el 24 % de las redes del mundo real, porque `/24` es el prefijo que más vas a ver en una oficina chica.

1. **Prefijo.** `/24` → 24 bits de red y 32 − 24 = **8 bits de host**. Ocho bits de host son un octeto entero: bloque de 2⁸ = 256 direcciones, de 0 a 255.
2. **Notación.** 24 = 3 octetos completos → **N.N.N.H**. Tres octetos de red y el cuarto entero de host; ningún octeto queda partido en dos.
3. **Máscara.** 24 unos → `11111111.11111111.11111111.00000000` = **255.255.255.0**. Es la máscara más famosa que existe.
4. **Red.** El último octeto de la IP es 10 y sus ocho bits son de host, así que se apagan: `00000000` = 0 → **red `192.168.10.0`**. Los tres primeros octetos son de red y quedan igual.
5. **Broadcast.** Los 8 bits de host en `1`: `11111111` = **255** (128 + 64 + 32 + 16 + 8 + 4 + 2 + 1) → **broadcast `192.168.10.255`**. Es el techo del bloque.
6. **Rango.** Red + 1 al principio y broadcast − 1 al final: `.1` a `.254`, cantidad 2⁸ − 2 = 256 − 2 = **254**. Si contás de 1 a 254 inclusive, son 254 números.

**Verificación.** La IP original termina en 10, y 10 está entre 1 y 254. Está adentro de su propia subred: la cuenta cierra.

```
Red: 192.168.10.0   Broadcast: 192.168.10.255   Hosts: 192.168.10.1 – 192.168.10.254 (254)
```

### Solución 2: 10.101.99.17/23

**Qué te piden y por qué.** Misma consigna, pero acá el prefijo es `/23`: el corte no cae en el cuarto octeto, cae en el tercero. Es el ejercicio que separa a los que entienden el método de los que memorizaron "la red termina en el último punto".

Un `/23` es el tamaño típico de una red de planta con varias **VLAN** juntas. Una VLAN es una red virtual: un grupo de equipos que se comporta como si tuviera su propio cableado.

1. **Prefijo.** `/23` → 23 bits de red y 32 − 23 = **9 bits de host**. Nueve bits son un bloque grande: 2⁹ = 512 direcciones, repartidas entre dos octetos (un pedazo del tercero y el cuarto completo).
2. **Notación.** 23 = 2 octetos completos (16) + 7 bits en el tercero → tercer octeto con 7 de red y 1 de host → **N.N.nnnnnnnh.H**. Contá las letras: dos `N` (16) + siete `n` (7) = 23 bits de red, y una `h` más el `H` = 1 + 8 = 9 bits de host. Cierra por los dos lados.
3. **Máscara.** 23 unos → `11111111.11111111.11111110.00000000` = **255.255.254.0**. El tercer octeto tiene siete unos y un cero: `11111110` = 254 (ojo, 254 y no 255: el cero final es un bit apagado). El cuarto es todo ceros.
4. **Red.** El tercer octeto es 99 = `01100011` (64 + 32 + 2 + 1). Los siete primeros bits son de red y el último es de host: `0110001` + `0` = `01100010` = 64 + 32 + 2 = 98. El cuarto octeto (17) es todo host y se apaga entero → **red `10.101.98.0`**.
5. **Broadcast.** El bit de host del tercer octeto pasa a `1`: `01100011` = 99 (el mismo valor que ya tenía la IP). El cuarto octeto, que es host entero, va todo en unos: 255 → **broadcast `10.101.99.255`**.
6. **Rango.** 2⁹ − 2 = **510** hosts. Primer host, la red más uno: `10.101.98.1`. Último host, el broadcast menos uno, que baja el cuarto octeto de 255 a 254: `10.101.99.254`.

**Verificación.** La IP es `10.101.99.17`. ¿Está entre `10.101.98.1` y `10.101.99.254`? Sí: el tercer octeto 99 entra en el rango 98–99, y el cuarto 17 está dentro de 1–254. La dirección vive en esta subred.

```
Red: 10.101.98.0   Broadcast: 10.101.99.255   Hosts: 10.101.98.1 – 10.101.99.254 (510)
```

**Atajo:** bloque = 512 (2⁹) → el tercer octeto salta de a 2 → 99 ÷ 2 = 49 (truncado) → 49 × 2 = 98 ✓.

### Solución 3: 209.165.200.227/27

**Qué te piden y por qué.** Un `/27` en una dirección pública. Este prefijo es el de las subredes chicas de verdad: 30 hosts es lo que necesita un aula, una oficina de cinco personas o un segmento de invitados.

Y el octeto interesante está bien cerca del borde (227), así que sirve para practicar el caso en el que la red y el broadcast quedan pegados al final del octeto.

1. **Prefijo.** `/27` → 27 bits de red y 32 − 27 = **5 bits de host**. Bloque de 2⁵ = 32 direcciones y 30 utilizables. Es el mismo prefijo del ejemplo guiado del capítulo 3.
2. **Notación.** 27 = 24 + 3 → cuarto octeto con 3 bits de red y 5 de host → **N.N.N.nnnhhhhh**.
3. **Máscara.** `11111111.11111111.11111111.11100000` = **255.255.255.224**. El cuarto octeto, `11100000`, tiene tres unos: 128 + 64 + 32 = 224.
4. **Red.** El cuarto octeto es 227 = `11100011` (128 + 64 + 32 + 2 + 1). Los tres primeros bits (`111`) son de red y los cinco últimos (`00011`) son de host: al apagarlos queda `111` + `00000` = `11100000` = 224 → **red `209.165.200.224`**.
5. **Broadcast.** Los tres bits de red siguen en `111` y los cinco de host se encienden: `11111111` = 255 → **broadcast `209.165.200.255`**, que en este caso es el techo del octeto.
6. **Rango.** 2⁵ − 2 = **30** hosts: de `209.165.200.225` (224 + 1) a `209.165.200.254` (255 − 1). Contá: 254 − 225 + 1 = 30 ✓.

**Verificación.** La IP 227 está entre 225 y 254: sí, y además está muy cerca del final, que es lo esperable en un bloque que termina en 255.

```
Red: 209.165.200.224   Broadcast: 209.165.200.255   Hosts: 209.165.200.225 – 209.165.200.254 (30)
```

### Solución 4: 172.31.45.252/24

**Qué te piden y por qué.** Es un `/24` como el ejercicio 1, pero la dirección termina en `.252`: casi el borde del bloque. Está acá a propósito, para que veas que un número grande en el último octeto no cambia nada del método.

Mucha gente ve `252` y piensa "esto es una máscara"; no lo es, es un host perfectamente válido.

1. **Prefijo.** `/24` → 24 bits de red y 32 − 24 = **8 bits de host**. Igual que en el ejercicio 1: bloque de 256.
2. **Notación.** **N.N.N.H**: tres octetos de red y el cuarto completo de host. No hay octeto partido.
3. **Máscara.** Los 24 unos de siempre: **255.255.255.0**.
4. **Red.** El último octeto es 252 (`11111100`) y sus ocho bits son de host, así que se apagan todos: `00000000` = 0 → **red `172.31.45.0`**.
5. **Broadcast.** Los ocho bits de host en unos: **255** → **broadcast `172.31.45.255`**.
6. **Rango.** 2⁸ − 2 = **254** hosts: de `.45.1` a `.45.254`. La dirección original es `.252`, así que está **dentro** del rango utilizable, a dos direcciones del broadcast.

**Verificación.** 252 está entre 1 y 254 ✓. Y ojo con la intuición: que 252 sea también un valor de máscara posible no lo convierte en red ni en broadcast. El rol de un número lo decide su posición respecto del corte, no su valor.

```
Red: 172.31.45.0   Broadcast: 172.31.45.255   Hosts: 172.31.45.1 – 172.31.45.254 (254)
```

### Solución 5: 10.1.8.200/26

**Qué te piden y por qué.** Un `/26` con el octeto interesante en un valor alto y redondo (200). Este es el prefijo de las subredes de 62 hosts: dos de estas entran justo en un `/24`, así que si alguna vez ves una red `/24` partida al medio, estás mirando dos `/26`.

1. **Prefijo.** `/26` → 26 bits de red y 32 − 26 = **6 bits de host**. Bloque de 2⁶ = 64 direcciones y 62 utilizables.
2. **Notación.** 26 = 24 + 2 → **N.N.N.nnhhhhhh**: dos bits de red y seis de host en el cuarto octeto, que completan los ocho bits.
3. **Máscara.** `11111111.11111111.11111111.11000000` = **255.255.255.192**. Dos unos en el cuarto octeto: 128 + 64 = 192.
4. **Red.** El cuarto octeto es 200 = `11001000` (128 + 64 + 8). Los dos primeros bits (`11`) son de red; los seis últimos (`001000`) son de host y se apagan: `11000000` = 192 → **red `10.1.8.192`**.
5. **Broadcast.** Los dos bits de red en `11` y los seis de host en unos: `11111111` = 255 → **broadcast `10.1.8.255`**.
6. **Rango.** 2⁶ − 2 = **62** hosts: de `10.1.8.193` (192 + 1) a `10.1.8.254` (255 − 1). Contá: 254 − 193 + 1 = 62 ✓.

**Verificación.** La IP es 200, y 200 está entre 193 y 254 ✓. Fijate además que el bloque arranca en 192: los múltiplos de 64 son 0, 64, 128, 192 y 256. El 192 es el cuarto, y el siguiente arrancaría en 256, o sea ya en el octeto de al lado.

```
Red: 10.1.8.192   Broadcast: 10.1.8.255   Hosts: 10.1.8.193 – 10.1.8.254 (62)
```

### Solución 6: 172.16.117.77/20

**Qué te piden y por qué.** Acá el prefijo es `/20`, así que el octeto interesante es el **tercero** y el cuarto es host completo. Es el ejercicio más grande del capítulo: 4.094 hosts, una red de campus, no de oficina. La cuenta es la misma de siempre; lo único distinto es que tenés que sostener dos octetos a la vez.

1. **Prefijo.** `/20` → 20 bits de red y 32 − 20 = **12 bits de host**. Bloque de 2¹² = 4.096 direcciones y 4.094 utilizables. Doce bits de host son un octeto entero (8) más cuatro bits del tercero.
2. **Notación.** 20 = 16 + 4 → tercer octeto con 4 bits de red y 4 de host, cuarto completo de host → **N.N.nnnnhhhh.H**. Red: 16 + 4 = 20. Host: 4 + 8 = 12. Cierra.
3. **Máscara.** `11111111.11111111.11110000.00000000` = **255.255.240.0**. El tercer octeto tiene cuatro unos y cuatro ceros: `11110000` = 128 + 64 + 32 + 16 = 240. El cuarto es todo ceros.
4. **Red.** El tercer octeto es 117 = `01110101` (64 + 32 + 16 + 4 + 1). Los cuatro primeros bits (`0111`) son de red y los cuatro últimos (`0101`) son de host: al apagarlos queda `01110000` = 64 + 32 + 16 = 112. El cuarto octeto (77) es host entero y se apaga completo → **red `172.16.112.0`**.
5. **Broadcast.** Los cuatro bits de red siguen en `0111` y los cuatro de host se encienden: `01111111` = 64 + 32 + 16 + 8 + 4 + 2 + 1 = 127. El cuarto va todo en unos: 255 → **broadcast `172.16.127.255`**.
6. **Rango.** 2¹² − 2 = **4.094** hosts: de `172.16.112.1` a `172.16.127.254`. El rango **atraviesa** varios valores del tercer octeto (112, 113… hasta 127), y eso es correcto: la subred entera vive entre 172.16.112.0 y 172.16.127.255.

**Verificación.** La IP es `172.16.117.77`. El tercer octeto 117 está entre 112 y 127 ✓; el cuarto 77 está entre 1 y 254 ✓. Adentro.

```
Red: 172.16.112.0   Broadcast: 172.16.127.255   Hosts: 172.16.112.1 – 172.16.127.254 (4094)
```

**Verificación con el atajo:** bloque = 2¹² = 4096; en el tercer octeto salta de a 16 → 117 ÷ 16 = 7 → 7 × 16 = 112 ✓.

### Solución 7: 10.1.1.101/25

**Qué te piden y por qué.** Un `/25` es medio `/24`, y es el ejemplo más claro de "una red partida al medio". Este ejercicio tiene una particularidad que vale oro.

El bit de red del cuarto octeto es un **cero** en la dirección original, así que la red da `.0`. La intuición de "la red siempre tiene el último octeto en cero" parece funcionar… cuando en realidad lo que hizo fue apagar el bit de host.

1. **Prefijo.** `/25` → 25 bits de red y 32 − 25 = **7 bits de host**. Bloque de 2⁷ = 128 direcciones y 126 utilizables.
2. **Notación.** 25 = 24 + 1 → **N.N.N.nhhhhhhh**: un solo bit de red en el cuarto octeto y siete de host. La notación más desbalanceada del capítulo.
3. **Máscara.** Los tres primeros octetos en 255 y el cuarto con un único uno a la izquierda: `...10000000` = **255.255.255.128**.
4. **Red.** El cuarto octeto es 101 = `01100101` (64 + 32 + 4 + 1). El primer bit (`0`) es de red y los siete restantes son de host: al apagarlos queda `00000000` = 0 → **red `10.1.1.0`**.
5. **Broadcast.** El bit de red sigue en `0` y los siete de host pasan a unos: `01111111` = 127 → **broadcast `10.1.1.127`**.
6. **Rango.** 2⁷ − 2 = **126** hosts: de `10.1.1.1` a `10.1.1.126`.

**Verificación.** 101 está entre 1 y 126 ✓. Acá está la trampa del ejercicio: la red es `.0` y el broadcast es `.127`, pero en la subred hermana (la otra mitad del `/24`) la red sería `.128` y el broadcast `.255`. Que el último octeto sea 0 no es lo que define la red.

```
Red: 10.1.1.0   Broadcast: 10.1.1.127   Hosts: 10.1.1.1 – 10.1.1.126 (126)
```

### Solución 8: 209.165.202.140/27

**Qué te piden y por qué.** Es exactamente el ejemplo guiado del capítulo 3, y está acá a propósito: es el control de que el ejemplo se entendió. Si lo resolvés sin mirar atrás y te da lo mismo, el método está instalado. Si no, volvé al capítulo 3 y repetí el ejemplo hasta que salga solo.

1. **Prefijo.** `/27` → 27 bits de red y 32 − 27 = **5 bits de host**. Bloque de 32 y 30 utilizables.
2. **Notación.** **N.N.N.nnnhhhhh**: tres `N`, tres `n` y cinco `h`.
3. **Máscara.** **255.255.255.224**, porque `11100000` en el cuarto octeto vale 128 + 64 + 32 = 224.
4. **Red.** El cuarto octeto es 140 = `10001100` (128 + 8 + 4). Los tres primeros bits (`100`) son de red y los cinco últimos (`01100`) son de host: al apagarlos queda `10000000` = 128 → **red `209.165.202.128`**.
5. **Broadcast.** Red `100` intacta y host `11111` encendido: `10011111` = 128 + 16 + 8 + 4 + 2 + 1 = 159 → **broadcast `209.165.202.159`**.
6. **Rango.** 2⁵ − 2 = **30** hosts: de `209.165.202.129` a `209.165.202.158`. Contá: 158 − 129 + 1 = 30 ✓.

**Verificación.** 140 está entre 129 y 158 ✓. Y el atajo confirma: 140 ÷ 32 = 4 (truncado), 4 × 32 = 128 ✓; broadcast = 128 + 32 − 1 = 159 ✓.

```
Red: 209.165.202.128   Broadcast: 209.165.202.159   Hosts: 209.165.202.129 – 209.165.202.158 (30)
```

### Solución 9: 192.168.28.45/28

**Qué te piden y por qué.** El último ejercicio es un `/28`: bloque de 16 y catorce hosts. Es el prefijo más chico que se usa con comodidad en la vida real, y el que más se presta a la cuenta del atajo, porque el bloque es un número chico y redondo.

Además, esta es la misma dirección que aparece en el ejemplo del atajo del capítulo 4: si resolviste ese ejemplo, ya tenés la mitad del ejercicio.

1. **Prefijo.** `/28` → 28 bits de red y 32 − 28 = **4 bits de host**. Bloque de 2⁴ = 16 direcciones y 14 utilizables.
2. **Notación.** 28 = 24 + 4 → **N.N.N.nnnnhhhh**: cuatro bits de red y cuatro de host en el cuarto octeto, mitad y mitad.
3. **Máscara.** Cuatro unos en el cuarto octeto: `...11110000` = 128 + 64 + 32 + 16 = 240 → **255.255.255.240**.
4. **Red.** El cuarto octeto es 45 = `00101101` (32 + 8 + 4 + 1). Los cuatro primeros bits (`0010`) son de red y los cuatro últimos (`1101`) son de host: al apagarlos queda `00100000` = 32 → **red `192.168.28.32`**.
5. **Broadcast.** Red `0010` intacta y host `1111` encendido: `00101111` = 32 + 8 + 4 + 2 + 1 = 47 → **broadcast `192.168.28.47`**.
6. **Rango.** 2⁴ − 2 = **14** hosts: de `192.168.28.33` (32 + 1) a `192.168.28.46` (47 − 1). Contá: 46 − 33 + 1 = 14 ✓.

**Verificación.** 45 está entre 33 y 46 ✓. Con el atajo: 45 ÷ 16 = 2, 2 × 16 = 32 ✓; broadcast 32 + 15 = 47 ✓.

```
Red: 192.168.28.32   Broadcast: 192.168.28.47   Hosts: 192.168.28.33 – 192.168.28.46 (14)
```

### Cómo saber si acertaste sin mirar la respuesta

Terminaste los nueve. Cuatro controles que sirven para cualquier ejercicio:

1. **La IP original cae dentro del rango.** Es la regla de oro y descarta el 90 % de los errores.
2. **La máscara tiene tantos unos como dice el prefijo.** Contalos: si no coinciden, el paso 3 está mal.
3. **La notación suma el prefijo y completa los octetos.** Ocho letras por octeto, sin excepción.
4. **El broadcast es red + bloque − 1.** Una suma para confirmar el paso 5.

Si los cuatro pasan, la respuesta es correcta aunque la hayas escrito con otro formato.

### Para llevar

- Las nueve direcciones se resuelven con los mismos seis pasos.
- Los ejercicios 1 y 4 son `/24`; el 3 y el 8, `/27`; el 9, `/28`.
- Los ejercicios 2 y 6 cruzan el corte al tercer octeto: ahí vive la dificultad.
- Cuatro controles: la IP en el rango, los unos del prefijo, la notación y el broadcast.

---

## 7. Tabla consolidada

> **En simple:** es la tabla del capítulo 5 con las respuestas puestas. Sirve para chequear de un vistazo, no para memorizar.

| Dirección IP/Prefijo | Notación | Máscara | Red | Broadcast | Hosts | Rango de Hosts |
|----------------------|----------|-------------------|------------------|-----------|:-----:|----------------|
| 192.168.10.10/24 | N.N.N.H | 255.255.255.0 | 192.168.10.0 | 192.168.10.255 | 254 | 192.168.10.1 – 192.168.10.254 |
| 10.101.99.17/23 | N.N.nnnnnnnh.H | 255.255.254.0 | 10.101.98.0 | 10.101.99.255 | 510 | 10.101.98.1 – 10.101.99.254 |
| 209.165.200.227/27 | N.N.N.nnnhhhhh | 255.255.255.224 | 209.165.200.224 | 209.165.200.255 | 30 | 209.165.200.225 – 209.165.200.254 |
| 172.31.45.252/24 | N.N.N.H | 255.255.255.0 | 172.31.45.0 | 172.31.45.255 | 254 | 172.31.45.1 – 172.31.45.254 |
| 10.1.8.200/26 | N.N.N.nnhhhhhh | 255.255.255.192 | 10.1.8.192 | 10.1.8.255 | 62 | 10.1.8.193 – 10.1.8.254 |
| 172.16.117.77/20 | N.N.nnnnhhhh.H | 255.255.240.0 | 172.16.112.0 | 172.16.127.255 | 4094 | 172.16.112.1 – 172.16.127.254 |
| 10.1.1.101/25 | N.N.N.nhhhhhhh | 255.255.255.128 | 10.1.1.0 | 10.1.1.127 | 126 | 10.1.1.1 – 10.1.1.126 |
| 209.165.202.140/27 | N.N.N.nnnhhhhh | 255.255.255.224 | 209.165.202.128 | 209.165.202.159 | 30 | 209.165.202.129 – 209.165.202.158 |
| 192.168.28.45/28 | N.N.N.nnnnhhhh | 255.255.255.240 | 192.168.28.32 | 192.168.28.47 | 14 | 192.168.28.33 – 192.168.28.46 |

Las columnas son las mismas del capítulo 5: la dirección original, la notación, la máscara, la red, el broadcast, la cantidad de hosts y el rango. La diferencia es que acá no hay casilleros vacíos.

### Para qué te sirve si ya resolviste todo

- **Para chequear de un vistazo.** Si tu respuesta de un ejercicio no coincide con su fila, buscá el paso donde se separaron. No hace falta rehacer todo.
- **Para ver el patrón.** Las filas 1 y 4 son `/24` con 254 hosts; la 3 y la 8 son `/27` con 30. El prefijo manda; la dirección solo decide dónde cae el bloque.
- **Para estudiar al revés.** Tapá la columna "Dirección IP/Prefijo" y tratá de reconstruir el dato de entrada a partir de la red, el broadcast y la máscara. Es un ejercicio más difícil y muy útil.

### Para llevar

- La tabla es el capítulo 5 con las respuestas: mismas filas, mismos datos.
- Sirve para comparar tu respuesta y ubicar el paso que falló.
- El prefijo manda: dos direcciones con el mismo prefijo dan la misma máscara y la misma cantidad de hosts.
- También sirve al revés: reconstruir la IP a partir de la red y el broadcast.

---

## 8. Errores comunes

> **En simple:** estos son los errores que aparecen una y otra vez, no solo en los exámenes sino en redes reales que dejan de funcionar.

Leelos como una lista de control antes de dar por buena una respuesta.

1. **Confundir red con broadcast.** Red = bits de host en `0`. Broadcast = bits de host en `1`. Son las DOS direcciones reservadas de cada subred.
2. **Olvidar el −2.** La primera dirección es la red y la última es el broadcast: los hosts utilizables son `2^h − 2`, no `2^h`. Si te olvidás, en un `/29` vas a decir 8 hosts cuando hay 6, y vas a asignar direcciones que no existen.
3. **Equivocarse en la conversión binaria.** El error más común de todos: `11111110` NO es 255, es **254**. `255` es `11111111`, ocho unos. Un "uno de más o de menos" en la máscara cambia toda la subred.
4. **Contar mal los bits del prefijo.** Un `/26` tiene 26 unos: `11111111.11111111.11111111.11000000`. Contá los `1` de la máscara y tienen que coincidir con el prefijo SIEMPRE.
5. **Confundir bloque con hosts.** El bloque (`2^h`) es el total de direcciones de la subred: incluye red y broadcast. Los hosts utilizables son bloque − 2. Para un `/28`, bloque 16 y hosts 14. Si te piden "cuántas direcciones entran", la respuesta es 16; si te piden "cuántos equipos", es 14.
6. **Escribir mal la notación.** En un `/22`, el tercer octeto tiene 6 bits de red y 2 de host (`nnnnnnhh`), NO 8 de red (`nnnnnnnn`). Contá los bits: 16 + 6 = 22. Si tu notación no suma el prefijo, está mal.

Y un séptimo error, este de trabajo real: **elegir la máscara por la cantidad de equipos y no por la topología**. Dos equipos con la misma red pero máscaras distintas (`/24` y `/25`) creen estar en la misma subred y no se ven.

### Para llevar

- Red es host en `0`; broadcast es host en `1`. No se confunden.
- El −2 no se olvida: sin él regalás dos direcciones que no existen.
- `11111111` es 255; `11111110` es 254. Contá los unos de la máscara.
- Bloque no es lo mismo que hosts: bloque − 2 = hosts utilizables.
- La notación tiene que sumar el prefijo, y la máscara la elige la topología, no la cantidad de equipos.

---

## 9. Ejercicios para practicar solo

> **En simple:** seis ejercicios nuevos, con la respuesta justo abajo de cada uno. Tapala antes de leer.

La respuesta está abajo de cada enunciado, pero el orden correcto es siempre el mismo: leé el enunciado, tapá lo que sigue, resolvé los seis datos y recién ahí bajá a comparar.

### Ejercicio 1: 192.168.50.100/22

Calculá notación, máscara, red, broadcast y rango.

Un `/22` en una dirección privada. El corte cae en el tercer octeto, así que este ejercicio es el hermano chico del ejercicio 6 del capítulo anterior. Pista: el bloque es de 1.024 direcciones, y en el tercer octeto el salto es de 4.

**Respuesta** (tapala antes de leer):

| Campo | Valor |
|-------|-------|
| Notación | N.N.nnnnnnhh.H |
| Máscara | 255.255.252.0 |
| Red | 192.168.48.0 |
| Broadcast | 192.168.51.255 |
| Hosts utilizables | 1.022 |
| Rango de hosts | 192.168.48.1 – 192.168.51.254 |

**Explicación:** `/22` = 16 + 6 → tercer octeto con 6 bits de red y 2 de host. Bloque = 2¹⁰ = 1.024 → en el tercer octeto salta de a 4. 50 ÷ 4 = 12 (truncado) → 12 × 4 = 48. El siguiente bloque arranca en 52, así que el broadcast es 192.168.51.255.

### Ejercicio 2: 10.200.150.75/21

Acá el tercer octeto vuelve a ser el interesante, con bloque de 2.048 y salto de 8. Es el mismo tipo de cuenta que el ejercicio anterior, pero con el octeto en 150: un valor que no es múltiplo de nada cómodo, así que la división truncada es la que decide todo.

**Respuesta** (tapala antes de leer):

| Campo | Valor |
|-------|-------|
| Notación | N.N.nnnnnhhh.H |
| Máscara | 255.255.248.0 |
| Red | 10.200.144.0 |
| Broadcast | 10.200.151.255 |
| Hosts utilizables | 2.046 |
| Rango de hosts | 10.200.144.1 – 10.200.151.254 |

**Explicación:** `/21` = 16 + 5 → tercer octeto con 5 bits de red y 3 de host. Bloque = 2¹¹ = 2.048 → salta de a 8 en el tercer octeto. 150 ÷ 8 = 18,75; truncado es 18; 18 × 8 = 144. El siguiente bloque arranca en 152, así que el broadcast es 10.200.151.255.

Si hubieras redondeado a 19, te daba 152 y la IP 150 no habría caído en el rango: ese es el control que te avisa del error.

### Ejercicio 3: 172.16.200.200/19

Bloque grande: 8.192 direcciones y salto de 32 en el tercer octeto. Es el ejercicio para practicar el caso en el que el octeto interesante está bien arriba, cerca del final.

**Respuesta** (tapala antes de leer):

| Campo | Valor |
|-------|-------|
| Notación | N.N.nnnhhhhh.H |
| Máscara | 255.255.224.0 |
| Red | 172.16.192.0 |
| Broadcast | 172.16.223.255 |
| Hosts utilizables | 8.190 |
| Rango de hosts | 172.16.192.1 – 172.16.223.254 |

**Explicación:** `/19` = 16 + 3 → tercer octeto con 3 bits de red y 5 de host. Bloque = 2¹³ = 8.192 → salta de a 32. 200 ÷ 32 = 6 → 6 × 32 = 192. Broadcast: 192 + 32 − 1 = 223 → 172.16.223.255.

Los tres bits de red del tercer octeto son `110` en el 200, y por eso la red da 192. Con el host encendido, `11011111` = 223.

### Ejercicio 4: 10.10.10.10/29

Un `/29` con una dirección "linda" (10.10.10.10) que igual cae en una subred que no arranca en cero. Bloque de 8, seis hosts: el tamaño de una subred de servicios o de un enlace chico.

**Respuesta** (tapala antes de leer):

| Campo | Valor |
|-------|-------|
| Notación | N.N.N.nnnnnhhh |
| Máscara | 255.255.255.248 |
| Red | 10.10.10.8 |
| Broadcast | 10.10.10.15 |
| Hosts utilizables | 6 |
| Rango de hosts | 10.10.10.9 – 10.10.10.14 |

**Explicación:** `/29` = 24 + 5 → cuarto octeto con 5 bits de red y 3 de host. Bloque = 2³ = 8. 10 ÷ 8 = 1 (truncado) → 1 × 8 = 8. Broadcast = 8 + 7 = 15. Solo 6 hosts.

Este es el ejercicio donde el error del −2 se nota más: si te olvidás de restar, vas a decir 8 hosts y a ofrecer las direcciones `.8` y `.15`, que son la red y el broadcast.

### Ejercicio 5: 203.0.113.7/30

Un clásico del mundo real: el enlace entre dos routers.

Es el caso más chico que se usa en producción (cuando la red ya está funcionando de verdad): dos hosts, un cable, dos puntas. Si alguna vez configuraste un enlace punto a punto, esta es la cuenta que había detrás. Ojo con la fila de notación de la tabla: está mal a propósito, para que la caces.

**Respuesta** (tapala antes de leer):

| Campo | Valor |
|-------|-------|
| Notación | N.N.N.nnhhhhhh... NO — revisá: /30 = 24 + 6 → N.N.N.nnnnnnhh |
| Máscara | 255.255.255.252 |
| Red | 203.0.113.4 |
| Broadcast | 203.0.113.7 |
| Hosts utilizables | 2 |
| Rango de hosts | 203.0.113.5 – 203.0.113.6 |

**Trampa pedagógica:** ¿viste qué fácil es escribir mal una notación por no contar bits? `/30` = 24 bits + 6 bits en el cuarto octeto → 6 `n` + 2 `h`. Los dos hosts (`.5` y `.6`) son el router de cada lado.

Sobre esa fila: la notación correcta de un `/30` es `N.N.N.nnnnnnhh` (24 + 6 = 30, y 6 + 2 completa el octeto). La versión `nnhhhhhh` corresponde a un `/26`, no a un `/30`: suma 26 bits de red.

El manual la deja escrita así, marcada con "NO — revisá", para que veas el error en el lugar donde aparece. Y el resto de la tabla está bien: bloque de 4, red 4, broadcast 7, hosts `.5` y `.6`.

### Ejercicio 6: 198.51.100.10/25

Cierra con un `/25`: medio bloque de 256 y salto de 128. Es el último ejercicio y el más tranquilo, pero tiene una particularidad: la dirección 10 es tan chica que la división da cero, y eso desconcierta.

**Respuesta** (tapala antes de leer):

| Campo | Valor |
|-------|-------|
| Notación | N.N.N.nhhhhhhh |
| Máscara | 255.255.255.128 |
| Red | 198.51.100.0 |
| Broadcast | 198.51.100.127 |
| Hosts utilizables | 126 |
| Rango de hosts | 198.51.100.1 – 198.51.100.126 |

**Explicación:** `/25` = 24 + 1 → un bit de red en el cuarto octeto. Bloque = 2⁷ = 128. 10 ÷ 128 = 0 (truncado) → red `.0`. La subred hermana de esta es la `.128`/`.255`.

Que la división dé cero es correcto y no es un error: el primer bloque de un `/25` va de 0 a 127, y la dirección 10 cae justo ahí. La subred hermana arranca en 128 y llega a 255. Entre las dos tenés el `/24` completo.

### Para llevar

- Estos seis ejercicios usan los mismos seis pasos, sin excepción.
- Los bloques grandes (`/22`, `/21`, `/19`) trabajan en el tercer octeto; los chicos (`/29`, `/30`, `/25`), en el cuarto.
- Truncá siempre: redondear te saca de la subred correcta.
- La división que da 0 es válida: es el primer bloque del rango.

---

## 10. Resumen de fórmulas

> **En simple:** son ocho fórmulas y en realidad son dos ideas: dónde está el corte (`32 − prefijo`) y cuánto mide el bloque (`2^h`).

| Concepto | Fórmula |
|----------|---------|
| Bits de host | 32 − prefijo |
| Total de direcciones (bloque) | 2^(32 − prefijo) |
| Hosts utilizables | 2^(32 − prefijo) − 2 |
| Salto entre subredes | 256 − valor del octeto de la máscara |
| Dirección de red | IP con todos los bits de host en `0` |
| Broadcast | Red + bloque − 1 |
| Primer host | Red + 1 |
| Último host | Broadcast − 1 |

Todo el resto es aritmética alrededor de esas dos ideas.

### Fila por fila, con el `/27` del capítulo 3

Usamos la dirección `209.165.202.140/27` para que veas cada fórmula con números:

- **Bits de host**: 32 − 27 = 5.
- **Total de direcciones (bloque)**: 2⁵ = 32.
- **Hosts utilizables**: 32 − 2 = 30.
- **Salto entre subredes**: 256 − 224 = 32. Ojo: esta fórmula solo aplica al octeto donde está el corte (en un `/27`, el cuarto).
- **Dirección de red**: la IP con los bits de host en 0. Es el paso 4, no una cuenta nueva.
- **Broadcast**: red + bloque − 1 → 128 + 32 − 1 = 159.
- **Primer host**: red + 1 → 129.
- **Último host**: broadcast − 1 → 158.

### Para llevar

- Dos ideas sostienen todo: el corte (`32 − prefijo`) y el bloque (`2^h`).
- Hosts utilizables = bloque − 2; el rango va de red + 1 a broadcast − 1.
- El salto entre subredes se calcula con `256 − máscara` solo en el octeto interesante.
- Con el `/27` del ejemplo: 5 bits de host, bloque 32, 30 hosts y rango de 129 a 158.

---

## 11. Comprobá lo que aprendiste

> **En simple:** seis preguntas para ver si entendiste el método y no solo lo memorizaste. Respondé antes de destapar.

Son las preguntas que separan al que memorizó del que entiende.

**1. ¿Cuántos bits de host tiene una /22 y cuántos hosts utilizables?**

**Respuesta:**

32 − 22 = **10 bits de host** → 2¹⁰ − 2 = **1.022 hosts**.

**2. ¿Cuál es la notación correcta de una /19?**

**Respuesta:**

19 = 16 + 3 → tercer octeto con 3 bits de red y 5 de host → **N.N.nnnhhhhh.H**. (La notación tiene que sumar el prefijo: 16 + 3 = 19.)

**3. ¿Por qué `255.255.255.254` no sirve como máscara para una red de dos equipos?**

**Respuesta:**

Porque `254` en binario es `11111110`: siete unos y un cero, o sea un prefijo `/31`. Con `/31` el bloque es de 2 direcciones y no alcanza para dos hosts más la red y el broadcast. Para dos equipos utilizables la máscara es `255.255.255.252`, que es `/30` con bloque de 4.

El `/31` existe y se usa en enlaces punto a punto (lo describe la RFC 3021), donde las dos direcciones se usan como hosts y no se reservan red ni broadcast. En estos ejercicios no aparece: trabajamos con `/24` a `/30`.

**4. Con `10.0.0.77/27`, ¿en qué subred cae la IP?**

**Respuesta:**

Bloque 32 → 77 ÷ 32 = 2 → red `10.0.0.64`, broadcast `.95`, hosts `.65` a `.94` (30 hosts). La IP 77 está en el rango → ✓.

**5. Dos hosts con IP `192.168.1.5/28` y `192.168.1.20/28`. ¿Están en la misma subred?**

**Respuesta:**

NO. Bloque 16: la `.5` cae en la subred `192.168.1.0` (hosts `.1` a `.14`) y la `.20` en la `192.168.1.16` (hosts `.17` a `.30`). Para comunicarse necesitan un router: son redes distintas, aunque compartan los primeros tres octetos. Este es el clásico "tengo IP pero no ping" por mala elección de máscara.

**6. ¿Qué le cambia a una subred agregarle UN bit de red (pasar de /27 a /28)?**

**Respuesta:**

Se **duplica** la cantidad de subredes (de 1 a 2) y se **reduce a la mitad** el tamaño de cada una (de 32 a 16 direcciones, de 30 a 14 hosts). Siempre: cada bit prestado es doble de subredes y mitad de hosts.

### Para llevar

- 10 bits de host en un `/22` dan 1.022 hosts utilizables.
- La notación de un `/19` es `N.N.nnnhhhhh.H`.
- `255.255.255.254` es `/31`, un caso especial; para dos equipos va `/30`.
- Dos hosts con máscara `/28` pueden estar en subredes distintas aunque compartan tres octetos.

---

## 12. Glosario

> **En simple:** las doce palabras que aparecen en el manual, cada una con su definición corta. Es la hoja de consulta rápida.

| Término | Qué es |
|---------|--------|
| **Prefijo /n** | Cantidad de bits de red de la dirección (CIDR) |
| **Notación N/n/H/h** | Radiografía de la dirección: octetos completos (N/H) y bits sueltos (n/h) |
| **Bits de red** | Los que "pertenecen" a la red — marcados por la máscara con 1 |
| **Bits de host** | Los que identifican al dispositivo — marcados por la máscara con 0 |
| **Máscara de subred** | 32 bits con unos consecutivos que definen el límite red/host |
| **Dirección de red** | Primera de la subred: bits de host en 0 |
| **Broadcast** | Última de la subred: bits de host en 1; llega a todos |
| **Hosts utilizables** | 2^h − 2: todo lo que está entre la red y el broadcast |
| **Bloque** | 2^(32 − prefijo): el total de direcciones de la subred |
| **Salto** | 256 − máscara: el paso entre subredes consecutivas |
| **Octeto interesante** | El octeto donde el límite cae en el medio (la máscara no es 0 ni 255 ahí) |
| **CIDR** | La notación `/n` que reemplazó a las clases fijas |

### Para llevar

- Las doce palabras se usan todo el tiempo; tenelas a mano al resolver.
- Octeto interesante es el único donde la máscara no es 0 ni 255.
- Bloque es el total de direcciones; hosts utilizables es bloque − 2.
- La notación `N/n/H/h` es la radiografía y el prefijo `/n` es su versión corta en números.

---

## 13. Resumen en 10 puntos

> **En simple:** el manual entero en diez líneas. Si entendés estas diez, el resto es práctica.

1. **Todo ejercicio se resuelve igual**: prefijo → notación → máscara → red → broadcast → rango.
2. **La notación tiene que sumar el prefijo**: si un `/22` no te da `N.N.nnnnnnhh.H`, está mal.
3. **La máscara son unos consecutivos** empezando por la izquierda; contá los unos y debe dar el prefijo.
4. **Red = bits de host en 0. Broadcast = bits de host en 1.** Esa es toda la matemática.
5. **Hosts utilizables = 2^h − 2**, siempre: red y broadcast se descartan.
6. **El atajo del bloque** (2^h, o 256 − máscara) te da la red con una división y media, sin binario.
7. **Verificá SIEMPRE**: la IP original tiene que caer entre el primer y el último host.
8. **Cada bit prestado duplica subredes y reduce a la mitad los hosts.**
9. **`255` es `11111111` y `11111110` es 254**, que corresponde a `/31`, no a `/30`.
10. **El error más común del mundo real**: dos equipos con IPs de subredes distintas creen que se ven, y no se ven sin un router.

---

> **Fuente:** Documentación propia basada en estándares de direccionamiento IPv4 y CIDR.

### Para llevar

- Los seis pasos siempre en el mismo orden: prefijo, notación, máscara, red, broadcast y rango.
- La máscara es el corte: unos para la red, ceros para el host. Con host en 0 sale la red; con host en 1, el broadcast.
- Los hosts utilizables son el bloque menos dos, y el rango va de red + 1 a broadcast − 1. Si te olvidás del −2, regalás dos direcciones que no existen.
- El atajo del bloque (`2^h`, o `256 − máscara`) evita el binario: dividís el octeto interesante, truncás y multiplicás. Sirve para chequear cualquier solución binaria.
- El control final es siempre el mismo: la IP original tiene que caer dentro del rango. Si no cae, hay un error y hay que volver al paso 1.
