(function(){
'use strict';
var KEY='dch-language-v2',lang='en',busy=false,observer=null;
var PAGE=window.DCH_ES_PAGE||{};
var ZH=Object.assign({},window.DCH_ZH_MAP||{},window.DCH_ZH_PAGE||{});
var FIL_ROOT=window.DCH_FIL_ROOT||{};
var FIL=Object.assign({},window.DCH_FIL_MAP||{},window.DCH_FIL_PAGE||{},FIL_ROOT);
var OVERRIDE=window.DCH_ES_OVERRIDE||{};
var EXACT=window.DCH_ES_EXACT||{};
var TITLES=window.DCH_ES_TITLES||{};
var REPAIRS=[["Planifica la financiación","Planifica la financiación"],["Estima financiación","Estima la financiación"],["después de deducible","después del deducible"],["Cuota de copago o facilidad","Copago o tarifa del centro"],["Importe estimado financiada","Importe financiado estimado"],["Importe bruto prestada","Importe bruto prestado"],["Costo de atención bruta","Costo bruto de la atención"],["Cobertura y asistencia aplicada","Cobertura y asistencia aplicadas"],["Deducible y copago incluido","Deducible y copago incluidos"],["COSTO ESTIMADO DE BOLSILLO","GASTO DE BOLSILLO ESTIMADO"],["Costo estimado de bolsillo","Gasto de bolsillo estimado"],["Promedio mensual de bolsillo","Gasto mensual medio de bolsillo"],["PAGO ESTIMADO MENSUAL DE ESTUDIANTE-PRÉSTAMO","PAGO MENSUAL ESTIMADO DEL PRÉSTAMO ESTUDIANTIL"],["Pago estimado mensual de estudiante-préstamo","Pago mensual estimado del préstamo estudiantil"],["Cuota de aseguradora estimada","Participación estimada de la aseguradora"],["Capital estimada","Capital estimado"],["Nueva hora de pago","Nuevo plazo de amortización"],["Intereses salvados","Intereses ahorrados"],["PODER REAL","POTENCIA REAL"],["EL RESULTADO K","RESULTADO EN K"],["RESULTADOS DE ACRES","RESULTADO EN ACRES"],["RESULTADO DE LA BARRA","RESULTADO EN BARES"],["RECAMBIO DE CUENTAS POR COBRAR","ROTACIÓN DE CUENTAS POR COBRAR"],["ROMPER-INCRUSTAR CPA","CPA DE EQUILIBRIO"],["DIFERENCIA CALENDARIO-DÍA","DIFERENCIA EN DÍAS NATURALES"],["ZONA TRIANGULAR","ÁREA DEL TRIÁNGULO"],["cuadrado unidades","unidades cuadradas"],["Escalena","Escaleno"],["A distancia de enfoque a partir del centro","Distancia focal desde el centro"],["Circlo","Círculo"],["Tonas de enfriamiento","Toneladas de refrigeración"],["Longitud de la broca","Longitud en bits"],["Porcentaje bruto-up","Porcentaje de ajuste bruto"],["Producto neto estimado","Ingresos netos estimados"],["Total quoted charges","Cargos totales cotizados"],["First-mortgage LTV","LTV de la primera hipoteca"],["Calories assigned","Calorías asignadas"],["Integer quotient","Cociente entero"],["Whole-number quotient","Cociente entero"],["Resulting weekday","Día de la semana resultante"],["Bargain element","Beneficio implícito"],["Strike-price exercise cost","Costo de ejercicio al precio fijado"],["Angle opposite b","Ángulo opuesto a b"],["Scale factor removed","Factor de escala eliminado"],["Working capital","Capital de trabajo"],["Annualized ROI","ROI anualizado"],["Adjusted ARR multiple","Múltiplo de ARR ajustado"],["Adjusted recovery","Recuperación ajustada"],["Cumulative percentile","Percentil acumulado"],["Approximate percentile","Percentil aproximado"],["Approximate perimeter","Perímetro aproximado"],["Attendance charge","Cargo por asistencia"],["Calculated DSCR","DSCR calculado"],["Calculated GPA","GPA calculado"],["Calculated EBITDA","EBITDA calculado"],["Equivalent resistance","Resistencia equivalente"],["Equivalent tablespoons","Cucharadas equivalentes"],["Watt-hour equivalent","Equivalente en vatios-hora"],["Pound-force","Libras-fuerza"],["Kilojoules","Kilojulios"],["Kilowatts","Kilovatios"],["Milligrams","Miligramos"],["Millimeters","Milímetros"],["Acute angle","Ángulo agudo"],["Additive inverse","Inverso aditivo"],["Nearest integer","Entero más cercano"],["Reciprocal","Recíproco"],["Semiperimeter","Semiperímetro"],["Largest angle","Ángulo mayor"],["Rise y₂ − y₁","Elevación y₂ − y₁"],["Run x₂ − x₁","Avance x₂ − x₁"],["Vertex x-coordinate","Coordenada x del vértice"],["Vertex y-coordinate","Coordenada y del vértice"],["Classification","Clasificación"],["Singular?","¿Singular?"],["Trace","Traza"],["Perimeter","Perímetro"],["Diameter","Diámetro"],["Radius squared","Radio al cuadrado"],["Remainder","Resto"],["Quotient","Cociente"],["Divisible?","¿Divisible?"],["US quarts","Cuartos de galón estadounidenses"],["US tablespoons","Cucharadas estadounidenses"],["Total contributed","Total aportado"],["Total realized gain","Ganancia realizada total"],["Total people-hours","Horas-persona totales"],["Total media spend","Gasto total en medios"],["Revenue-based component","Componente basado en ingresos"],["Service-based portion","Componente basado en servicios"],["Staff component","Componente de personal"],["Value-based charge","Cargo basado en el valor"],["Value-to-cost multiple","Múltiplo valor/costo"],["Worker PIA reference","PIA de referencia del trabajador"],["Medicare portion","Parte de Medicare"],["Income-multiple approach","Enfoque por múltiplo de ingresos"],["Endpoint protection","Protección de terminales"],["One-time onboarding","Incorporación inicial"],["Platform setup","Configuración de la plataforma"],["Recovery buffer","Margen de recuperación"],["Rounded-up million-dollar layer","Tramo de un millón de dólares redondeado al alza"],["la tasa de tope","la tasa de capitalización"],["La tasa de tope","La tasa de capitalización"],["Tasa de límite:","Tasa de capitalización:"],["rendimiento de efectivo en efectivo","rentabilidad sobre el efectivo invertido"],["Ingresos recurrentes agitados","Ingresos recurrentes perdidos por bajas"],["ganancias anteriores","ingresos dejados de percibir"],["El valor de la morada","El valor de la vivienda"],["valor de la morada","valor de la vivienda"],["Semanas próximas:","Semanas transcurridas aproximadas:"],["Coberturas adicionales anuales adicionales","Coberturas adicionales anuales"],["Otros coberturas adicionales","Otras coberturas adicionales"],["Coberturas adicionales contratados, no de propiedad y otros","Coberturas para vehículos contratados, no propios y otras"],["Título estimado y costo de liquidación","Costo estimado del seguro de título y del cierre"],["según la facilidad","según el centro"],["depositar los asuntos de tiempo","el momento de los depósitos es importante"],["declaración introducida","rentabilidad introducida"],["declaración anual de cada año","rentabilidad anual de cada año"],["tasa de factores","tasa factor"],["Los horarios de sorteos","Los calendarios de disposiciones"],["períodos de sorteo","períodos de disposición"],["período de sorteo","período de disposición"],["sorteos futuros","disposiciones futuras"],["los sorteos futuros","las disposiciones futuras"],["los sorteos y","las disposiciones y"],["los sorteos,","las disposiciones,"],["Tarifa de sorteo","Comisión por disposición"],["un sorteo de línea de crédito","una disposición de una línea de crédito"],["El sorteo se modela","La disposición se modela"],["arranque imponible","contraprestación imponible"],["intercambio simplificado de tipo similar","intercambio simplificado de bienes de la misma naturaleza"],["1031 intercambios","Los intercambios 1031"],["Crédito de intercambio","Valor del vehículo entregado a cuenta"],["crédito de intercambio","valor del vehículo entregado a cuenta"],["Pago inicial + intercambio","Pago inicial + vehículo entregado a cuenta"],["El intercambio, el tipo de tarjeta","La comisión de intercambio, el tipo de tarjeta"],["cargos de aval, liquidación y registro","costos de coberturas adicionales, cierre y registro"],["tasas de título","tarifas del seguro de título"],["precios promulgados","tarifas reguladas"],["costos blandos","costos indirectos"],["factores básicos de conducción y de la industria, los factores de la industria y de los factores de la prima","la prima base y los factores editables del conductor y del sector"],["imágenes y ayuda de seguro","pruebas de diagnóstico por imagen y cobertura del seguro"],["suposiciones editables de implantes, coronas, imágenes y seguros","valores editables para el implante, la corona, las pruebas de imagen y el seguro"],["costos de exámenes dentales de emergencia, imágenes, tratamiento y medicamentos","costos del examen dental de urgencia, las pruebas de imagen, el tratamiento y los medicamentos"],["costos de conducto radicular, corona, imágenes y dentales relacionados con supuestos de seguro editables","costos de la endodoncia, la corona, las pruebas de imagen y otros servicios dentales mediante supuestos editables del seguro"],["Evaluación de especialistas e imágenes","Evaluación del especialista y pruebas de imagen"],["Examen inicial e imágenes","Examen inicial y pruebas de imagen"],["Visitas de mantenimiento e imágenes","Visitas de mantenimiento y pruebas de imagen"],["Planificación, imágenes y costo permitido por el médico","Costo permitido de planificación, pruebas de imagen y honorarios médicos"],["Medicación, laboratorios y costo permitido por imágenes","Costo permitido de medicamentos, análisis y pruebas de imagen"],["Marca de beneficio","Recargo"],["el marcado","el recargo"],["El marcado","El recargo"],["Marcado (%)","Recargo sobre el costo (%)"],["Marcado de mantenimiento","Recargo de mantenimiento"],["Marcado en el costo","Recargo sobre el costo"],["margen añadido","recargo sobre el costo"],["Margen añadido","Recargo sobre el costo"],["Calculadora de costo del seguro de cibernético","Calculadora del costo del seguro cibernético"],["Calculadora de comisión de cuadrado","Calculadora de comisiones de Square"],["Calculadora de básica","Calculadora básica"],["Calculadora de binaria","Calculadora binaria"],["Calculadora de decimal a binaria","Calculadora de decimal a binario"],["Calculadora de binaria a decimal","Calculadora de binario a decimal"],["Calculadora de valor de futuro","Calculadora de valor futuro"],["Calculadora de valor de presente","Calculadora de valor presente"],["Calculadora de costo de abogado de impuesto","Calculadora del costo de un abogado fiscal"],["Calculadora de costo de limpieza de dental","Calculadora del costo de una limpieza dental"],["Calculadora de costo de IVF","Calculadora del costo de la fecundación in vitro (FIV)"],["Calculadora de impuesto de medicare","Calculadora del impuesto de Medicare"],["Calculadora de impuesto de adicional Medicare","Calculadora del impuesto adicional de Medicare"],["Calculadora de impuesto de 1099","Calculadora de impuestos para trabajadores con formulario 1099"],["Calculadora de relación de actual","Calculadora del ratio corriente"],["cirugía de mohs","cirugía de Mohs"],["beneficio de shopify","beneficio de Shopify"],["comisión de shopify","comisiones de Shopify"],["beneficio de airbnb","beneficio de Airbnb"]];

/* v19.0.16: recurring literal-translation repairs applied to dynamic text. */
REPAIRS=REPAIRS.concat([["automóvileses","automóviles"],["Calculadora de leasing de automóvil","Calculadora de leasing de automóviles"],["Calculadora de pagos de leasing de automóvil","Calculadora de cuotas de leasing de automóviles"],["Cuota mensual estimada del leasing","Cuota mensual estimada del leasing"],["PAGO DE ARRENDAMIENTO MENSUAL ESTIMADO","CUOTA MENSUAL ESTIMADA DEL LEASING"],["pago de arrendamiento mensual estimado","cuota mensual estimada del leasing"],["Pago de arrendamiento mensual","Cuota mensual del leasing"],["pago de arrendamiento mensual","cuota mensual del leasing"],["pago mensual de arrendamiento","cuota mensual del leasing"],["Pago mensual de arrendamiento","Cuota mensual del leasing"],["plazo del arrendamiento","plazo del leasing"],["Plazo de arrendamiento","Plazo del leasing"],["factor de financiación","factor de financiación"],["Factor monetario","Factor de financiación"],["Factor de financiación","Factor de financiación"],["Pago inicial o reducción del costo capitalizado","Entrada o reducción del costo capitalizado"],["Precio de venta recomendado del vehículo (MSRP)","Precio de venta recomendado del vehículo (MSRP)"],["Salario bruto por período de pago","Salario bruto por período de pago"],["Otras deducciones por nómina","Otras deducciones por período de pago"],["Pagos de nómina por año","Períodos de pago al año"],["Impuestos estimados por período de pago","Impuestos estimados por período de pago"],["Salario neto anual estimado","Salario neto anual estimado"],["Salario neto estimado","Salario neto estimado"],["en el plazo que elijas","en el plazo que elijas"],["Plazo para liquidar la deuda","Plazo para liquidar la deuda"],["Tarjeta de crédito TAE","TAE de la tarjeta de crédito"]]);

/* v19.0.16: Spanish contraction and gender repairs. */
REPAIRS=REPAIRS.concat([[" a el "," al "],[" de el "," del "],["el financiación","la financiación"],["El financiación","La financiación"]]);
var MONTHS={January:'enero',February:'febrero',March:'marzo',April:'abril',May:'mayo',June:'junio',July:'julio',August:'agosto',September:'septiembre',October:'octubre',November:'noviembre',December:'diciembre'};
/* v19.0.16: natural Spanish overrides retained from mobile visual QA. */
Object.assign(OVERRIDE,{"Mortgage Extra Payment Calculator":"Calculadora de pagos extra de la hipoteca","Mortgage Extra Payment Calculator | Daily Calculator Hub":"Calculadora de pagos extra de la hipoteca | Daily Calculator Hub","Credit Card Payoff Calculator":"Calculadora para saldar una tarjeta de crédito","Mortgage Payoff Calculator":"Calculadora para liquidar una hipoteca","New payoff time:":"Nuevo plazo de amortización:","Payoff time with extra:":"Plazo de amortización con el pago extra:","Scheduled payment:":"Cuota mensual original:","Cash received after fee:":"Importe neto recibido tras la comisión:","Find the right calculator, faster.":"Encuentra rápidamente la calculadora que necesitas.","Only 24 cards are loaded at a time for faster performance.":"Para mejorar el rendimiento, solo se muestran 24 calculadoras por página.","Mortgage, tax, BMI, percentage…":"Hipoteca, impuestos, IMC…","See how an extra monthly mortgage payment can reduce interest and payoff time.":"Comprueba cómo un pago mensual extra puede reducir los intereses y acortar el plazo de la hipoteca.","Original loan amount ($)":"Importe original del préstamo ($)","Extra monthly payment ($)":"Pago mensual extra ($)","Interest saved:":"Intereses ahorrados:","Time saved":"Tiempo ahorrado","Calculators":"Calculadoras","Calculator":"Calculadora","APY Calculator":"Calculadora de rendimiento porcentual anual (APY)","Debt Payoff Calculator":"Calculadora para liquidar deudas"});

/* v19.0.16: authoritative Spanish terminology and locale policy. */
Object.assign(OVERRIDE,{"Auto Lease Calculator":"Calculadora de leasing de automóviles","Car Lease Payment Calculator":"Calculadora de cuotas de leasing de automóviles","Car Lease Payment Calculator | Daily Calculator Hub":"Calculadora de cuotas de leasing de automóviles | Daily Calculator Hub","Open Auto Lease Calculator":"Abrir la calculadora de leasing de automóviles","Estimated monthly lease payment":"Cuota mensual estimada del leasing","ESTIMATED MONTHLY LEASE PAYMENT":"CUOTA MENSUAL ESTIMADA DEL LEASING","Lease term (months)":"Plazo del leasing (meses)","Money factor":"Factor de financiación","Negotiated vehicle price ($)":"Precio acordado del vehículo ($)","Vehicle MSRP ($)":"Precio de venta recomendado del vehículo (MSRP) ($)","Down payment or cap-cost reduction ($)":"Entrada o reducción del costo capitalizado ($)","Sales tax on payment (%)":"Impuesto sobre la cuota (%)","Estimated total lease outlay:":"Costo total estimado del leasing:","Base payment before tax:":"Cuota base antes de impuestos:","Monthly depreciation:":"Depreciación mensual:","Monthly finance charge:":"Costo financiero mensual:","Estimate an auto lease payment from negotiated price, residual value, money factor, term, fees, and sales tax.":"Calcula la cuota de un leasing de automóvil a partir del precio acordado, el valor residual, el factor de financiación, el plazo, las comisiones y el impuesto sobre las ventas.","Estimate a monthly vehicle lease payment from negotiated price, residual value, money factor, term, fees, down payment and sales tax.":"Calcula la cuota mensual de un leasing de automóvil a partir del precio acordado, el valor residual, el factor de financiación, el plazo, las comisiones, la entrada y el impuesto sobre las ventas.","Estimate a monthly vehicle lease payment from negotiated price, residual value, money factor, term, fees, down payment and sales tax. Enter the requested values, calculate, review the result, and compare more than one realistic scenario before making a decision.":"Calcula la cuota mensual de un leasing de automóvil a partir del precio acordado, el valor residual, el factor de financiación, el plazo, las comisiones, la entrada y el impuesto sobre las ventas. Introduce los valores solicitados, calcula, revisa el resultado y compara varios escenarios realistas antes de tomar una decisión.","Estimate a monthly vehicle lease payment from negotiated price, residual value, money factor, term, fees, down payment and sales tax. It is designed for fast planning and comparison in the United States. The output is an estimate, not a binding quote, approval, tax determination, insurance offer or professional recommendation.":"Calcula la cuota mensual de un leasing de automóvil a partir del precio acordado, el valor residual, el factor de financiación, el plazo, las comisiones, la entrada y el impuesto sobre las ventas. Está diseñada para hacer estimaciones y comparaciones rápidas en Estados Unidos. El resultado es orientativo y no constituye una oferta vinculante, una aprobación, una determinación fiscal, una oferta de seguro ni una recomendación profesional.","Adjusted capitalized cost equals negotiated price plus financed fees minus the cap-cost reduction. Monthly depreciation is the difference between adjusted cost and residual divided by the lease term; the money factor produces the finance charge.":"El costo capitalizado ajustado es el precio acordado más las comisiones financiadas menos la reducción del costo capitalizado. La depreciación mensual es la diferencia entre ese costo ajustado y el valor residual, dividida entre el plazo del leasing; el factor de financiación determina el costo financiero.","Real lease quotes may include registration, disposition fees, security deposits, mileage limits, incentives, taxes calculated differently by state and dealer-specific terms.":"Las ofertas reales de leasing pueden incluir gastos de matriculación, cargos por devolución, depósitos de garantía, límites de kilometraje, incentivos, impuestos calculados de forma distinta según el estado y condiciones específicas del concesionario.","Estimate a car loan payment.":"Calcula la cuota de un préstamo para automóvil.","Car Affordability Calculator":"Calculadora de presupuesto para automóvil","Open Car Affordability Calculator":"Abrir la calculadora de presupuesto para automóvil","Auto Loan Payoff Calculator":"Calculadora para liquidar un préstamo para automóvil","Auto Loan Payoff Calculator →":"Calculadora para liquidar un préstamo para automóvil →","Gross pay per paycheck ($)":"Salario bruto por período de pago ($)","Other deductions per paycheck ($)":"Otras deducciones por período de pago ($)","Paychecks per year":"Períodos de pago al año","Estimated taxes per paycheck:":"Impuestos estimados por período de pago:","Estimated annual take-home:":"Salario neto anual estimado:","Estimated take-home pay":"Salario neto estimado","ESTIMATED TAKE-HOME PAY":"SALARIO NETO ESTIMADO","Estimate take-home pay after federal, state, payroll taxes, and other deductions.":"Calcula el salario neto después de los impuestos federales, estatales, los impuestos sobre la nómina y otras deducciones.","Estimate take-home pay after federal, state, payroll taxes, and other deductions. Enter the requested values, calculate, review the result, and compare more than one realistic scenario before making a decision.":"Calcula el salario neto después de los impuestos federales, estatales, los impuestos sobre la nómina y otras deducciones. Introduce los valores solicitados, calcula, revisa el resultado y compara varios escenarios realistas antes de tomar una decisión.","Estimate take-home pay and deductions.":"Calcula el salario neto y las deducciones.","Credit Card Payoff Calculator":"Calculadora para liquidar una tarjeta de crédito","Credit Card Payoff Calculator | Daily Calculator Hub":"Calculadora para liquidar una tarjeta de crédito | Daily Calculator Hub","Calculate the monthly payment needed to pay off a credit card balance within your target time.":"Calcula el pago mensual necesario para liquidar el saldo de una tarjeta de crédito en el plazo que elijas.","Calculate the monthly payment needed to pay off a credit card balance within your target time. Enter the requested values, calculate, review the result, and compare more than one realistic scenario before making a decision.":"Calcula el pago mensual necesario para liquidar el saldo de una tarjeta de crédito en el plazo que elijas. Introduce los valores solicitados, calcula, revisa el resultado y compara varios escenarios realistas antes de tomar una decisión.","Credit card APR (%)":"TAE de la tarjeta de crédito (%)","Target payoff time (months)":"Plazo para liquidar la deuda (meses)","Required monthly payment":"Pago mensual necesario","REQUIRED MONTHLY PAYMENT":"PAGO MENSUAL NECESARIO","Total of payments:":"Total pagado:","Estimated payoff date:":"Fecha estimada de liquidación:"});

/* v19.0.16: vehicle-leasing terminology used across related calculators. */
Object.assign(OVERRIDE,{"Residual value at lease end ($)":"Valor residual al finalizar el leasing ($)","Lease Buyout Calculator":"Calculadora de compra al finalizar el leasing","Lease Buyout Calculator | Daily Calculator Hub":"Calculadora de compra al finalizar el leasing | Daily Calculator Hub","Lease buyout or residual value ($)":"Precio de compra o valor residual del leasing ($)","Estimate financing for a vehicle lease buyout, including residual value, taxes, fees and loan interest.":"Calcula la financiación para comprar el vehículo al finalizar el leasing, incluidos el valor residual, los impuestos, las comisiones y los intereses del préstamo.","Estimate financing for a vehicle lease buyout, including residual value, taxes, fees and loan interest. Enter the requested values, calculate, review the result, and compare more than one realistic scenario before making a decision.":"Calcula la financiación para comprar el vehículo al finalizar el leasing, incluidos el valor residual, los impuestos, las comisiones y los intereses del préstamo. Introduce los valores solicitados, calcula, revisa el resultado y compara varios escenarios realistas antes de tomar una decisión.","Estimate financing for a vehicle lease buyout, including residual value, taxes, fees and loan interest. It is designed for fast planning and comparison in the United States. The output is an estimate, not a binding quote, approval, tax determination, insurance offer, legal conclusion, medical recommendation or professional advice.":"Calcula la financiación para comprar el vehículo al finalizar el leasing, incluidos el valor residual, los impuestos, las comisiones y los intereses del préstamo. Está diseñada para hacer estimaciones y comparaciones rápidas en Estados Unidos. El resultado es orientativo y no constituye una oferta vinculante, una aprobación, una determinación fiscal, una oferta de seguro, una conclusión jurídica, una recomendación médica ni asesoramiento profesional.","Estimate excess-mileage charges and the monthly reserve needed before an auto lease ends.":"Calcula los cargos por exceso de kilometraje y la reserva mensual necesaria antes de que finalice el leasing de un automóvil.","Estimate excess-mileage charges and the monthly reserve needed before an auto lease ends. Enter your own values, calculate, and compare scenarios in US dollars.":"Calcula los cargos por exceso de kilometraje y la reserva mensual necesaria antes de que finalice el leasing de un automóvil. Introduce tus propios valores, calcula y compara escenarios en dólares estadounidenses.","Estimate excess-mileage charges and the monthly reserve needed before an auto lease ends. The calculation runs locally in your browser and is intended for planning and comparison.":"Calcula los cargos por exceso de kilometraje y la reserva mensual necesaria antes de que finalice el leasing de un automóvil. El cálculo se realiza localmente en tu navegador y sirve para planificar y comparar.","Lease Mileage Overage Calculator":"Calculadora de exceso de kilometraje del leasing","Lease Mileage Overage Calculator | Daily Calculator Hub":"Calculadora de exceso de kilometraje del leasing | Daily Calculator Hub","Lease contracts may include disposition fees, wear charges, mileage purchases or rounding rules.":"Los contratos de leasing pueden incluir cargos por devolución, cargos por desgaste, compra de kilometraje adicional o reglas de redondeo.","Odometer miles at lease start":"Kilometraje del odómetro al iniciar el leasing","Projected lease mileage equals miles already driven during the lease plus expected future miles; excess miles are multiplied by the contract charge.":"El kilometraje previsto es la suma de las millas ya recorridas y las que se espera recorrer hasta el final del leasing; el exceso se multiplica por el cargo por milla indicado en el contrato.","Projected lease miles used:":"Kilometraje total previsto:","Total miles allowed by lease":"Kilometraje total permitido por el contrato","Vehicle Registration Fee Calculator":"Calculadora de tasas de matriculación del vehículo","Vehicle Registration Fee Calculator →":"Calculadora de tasas de matriculación del vehículo →","Open Vehicle Registration Fee Calculator":"Abrir la calculadora de tasas de matriculación del vehículo","Car Lease Buyout Calculator":"Calculadora de compra del automóvil al finalizar el leasing","Car Lease Buyout Calculator | Daily Calculator Hub":"Calculadora de compra del automóvil al finalizar el leasing | Daily Calculator Hub","Estimate a lease buyout price and compare it with the vehicle’s current market value.":"Calcula el precio de compra al finalizar el leasing y compáralo con el valor de mercado actual del vehículo.","Estimate a lease buyout price and compare it with the vehicle’s current market value. The calculation runs locally in your browser and is intended for planning and comparison.":"Calcula el precio de compra al finalizar el leasing y compáralo con el valor de mercado actual del vehículo. El cálculo se realiza localmente en tu navegador y sirve para planificar y comparar.","Quick summary: Estimate a lease buyout price and compare it with the vehicle’s current market value.":"Resumen rápido: calcula el precio de compra al finalizar el leasing y compáralo con el valor de mercado actual del vehículo.","Actual payoff quotes, taxes, registration, inspection, financing and disposition rules vary by contract and state. Request the lessor’s current written buyout quote.":"El importe de compra, los impuestos, la matriculación, la inspección, la financiación y los cargos finales varían según el contrato y el estado. Solicita al arrendador una oferta de compra actualizada por escrito.","Estimated buyout total":"Costo total estimado de compra","Estimated equity after buyout:":"Valor neto estimado después de la compra:","Estimated vehicle market value ($)":"Valor de mercado estimado del vehículo ($)","Lease residual or buyout amount ($)":"Valor residual o importe de compra ($)","The buyout total adds entered fees and sales tax to the residual amount, then compares that total with the entered market value.":"El costo total de compra suma las comisiones y el impuesto sobre las ventas al valor residual, y después lo compara con el valor de mercado introducido.","Lease vs Buy Car Calculator":"Calculadora para comparar leasing y compra de automóvil","Lease vs Buy Car Calculator | Daily Calculator Hub":"Calculadora para comparar leasing y compra de automóvil | Daily Calculator Hub","Compare the net cost of leasing a vehicle with buying and retaining equity.":"Compara el costo neto del leasing de un vehículo con el de comprarlo, teniendo en cuenta su valor estimado al final.","Compare the net cost of leasing a vehicle with buying and retaining equity. The calculation runs locally in your browser and is intended for planning and comparison.":"Compara el costo neto del leasing de un vehículo con el de comprarlo, teniendo en cuenta su valor estimado al final. El cálculo se realiza localmente en tu navegador y sirve para planificar y comparar.","Quick summary: Compare the net cost of leasing a vehicle with buying and retaining equity.":"Resumen rápido: compara el costo neto del leasing de un vehículo con el de comprarlo, teniendo en cuenta su valor estimado al final.","Estimated vehicle equity at end ($)":"Valor neto estimado del vehículo al final ($)","Lease cost adds upfront, monthly and lease-end charges. Buy cost adds down payment and payments, then subtracts estimated ending equity.":"El costo del leasing suma la entrada, las cuotas mensuales y los cargos finales. El costo de compra suma la entrada y las cuotas, y resta el valor estimado del vehículo al final.","Lease monthly payment ($)":"Cuota mensual del leasing ($)","Lease upfront cost ($)":"Entrada del leasing ($)","Lease-end fees ($)":"Cargos al finalizar el leasing ($)","Net lease cost:":"Costo neto del leasing:","Mileage charges, maintenance, taxes, financing differences and resale uncertainty may materially change the comparison.":"Los cargos por kilometraje, el mantenimiento, los impuestos, las diferencias de financiación y la incertidumbre sobre la reventa pueden cambiar de forma importante la comparación.","Open Car Lease Payment Calculator":"Abrir la calculadora de cuotas de leasing de automóviles"});
var ABBRMONTHS={Jan:'ene',Feb:'feb',Mar:'mar',Apr:'abr',May:'may',Jun:'jun',Jul:'jul',Aug:'ago',Sep:'sep',Sept:'sep',Oct:'oct',Nov:'nov',Dec:'dic'};
var DAYS={Monday:'lunes',Tuesday:'martes',Wednesday:'miércoles',Thursday:'jueves',Friday:'viernes',Saturday:'sábado',Sunday:'domingo'};
var originalText=new WeakMap(),originalAttrs=new WeakMap();
function normalizeLanguage(x){return x==='es'?'es':(x==='fil'||x==='fil-PH'||x==='tl'?'fil':(x==='zh-CN'||x==='zh-cn'||x==='zh'?'zh-CN':'en'))}
function saved(){try{return normalizeLanguage(localStorage.getItem(KEY))}catch(e){return'en'}}
function repairOnce(s,a,b,i){
 if(!a||a===b)return s;
 if(b.indexOf(a)<0)return s.split(a).join(b);
 var token='\uE000DCH_REPAIR_'+i+'\uE001';while(s.indexOf(token)>=0)token+='_';
 s=s.split(b).join(token);s=s.split(a).join(b);return s.split(token).join(b)
}
function polish(s){
 s=String(s);for(var i=0;i<REPAIRS.length;i++)s=repairOnce(s,REPAIRS[i][0],REPAIRS[i][1],i);
 s=s.replace(/\bautomóviles(?:es)+\b/gi,function(x){return x.charAt(0)==='A'?'Automóviles':'automóviles'})
    .replace(/\baplicada(?:s)+\b/gi,function(x){return x.charAt(0)==='A'?'Aplicadas':'aplicadas'})
    .replace(/\bincluido(?:s)+\b/gi,function(x){return x.charAt(0)==='I'?'Incluidos':'incluidos'})
    .replace(/¿{2,}(Singular|Divisible)\?/g,'¿$1?')
    .replace(/\bNoI\b/g,'NOI');
 return s
}
function numberDate(s){
 var m=s.match(/^(January|February|March|April|May|June|July|August|September|October|November|December)\s+(\d{1,2}),\s+(\d{4})$/);if(m)return m[2]+' de '+MONTHS[m[1]]+' de '+m[3];
 m=s.match(/^(January|February|March|April|May|June|July|August|September|October|November|December)\s+(\d{4})$/);if(m)return MONTHS[m[1]]+' de '+m[2];
 m=s.match(/^(Jan|Feb|Mar|Apr|May|Jun|Jul|Aug|Sep|Sept|Oct|Nov|Dec)\s+(\d{1,2}),\s+(\d{4})$/);if(m)return m[2]+' '+ABBRMONTHS[m[1]]+' '+m[3];
 m=s.match(/^(Jan|Feb|Mar|Apr|May|Jun|Jul|Aug|Sep|Sept|Oct|Nov|Dec)\s+(\d{1,2}),\s+(\d{4})\s+[–-]\s+(Jan|Feb|Mar|Apr|May|Jun|Jul|Aug|Sep|Sept|Oct|Nov|Dec)\s+(\d{1,2}),\s+(\d{4})$/);if(m)return m[2]+' '+ABBRMONTHS[m[1]]+' '+m[3]+' – '+m[5]+' '+ABBRMONTHS[m[4]]+' '+m[6];
 return null;
}
function dynamic(s){var m,d=numberDate(s);if(d)return d;if(DAYS[s])return DAYS[s];
 m=s.match(/^\$(-?[0-9,]+(?:\.[0-9]+)?)$/);if(m&&m[1].indexOf('.')<0&&m[1].indexOf(',')>=0&&!/^-?[1-9]\d{0,2}(,\d{3})+$/.test(m[1]))m=null;if(m){var cp=m[1].split('.'),cn=Number(m[1].replace(/,/g,''));if(Number.isFinite(cn))return new Intl.NumberFormat('es-ES',{style:'currency',currency:'USD',currencyDisplay:'narrowSymbol',useGrouping:true,minimumFractionDigits:cp[1]?cp[1].length:0,maximumFractionDigits:cp[1]?cp[1].length:0}).format(cn)}
 m=s.match(/^(-?[0-9,]+(?:\.[0-9]+)?)\s*%$/);if(m&&m[1].indexOf('.')<0&&m[1].indexOf(',')>=0&&!/^-?[1-9]\d{0,2}(,\d{3})+$/.test(m[1]))m=null;if(m){var pp=m[1].split('.'),pn=Number(m[1].replace(/,/g,''));if(Number.isFinite(pn))return new Intl.NumberFormat('es-ES',{style:'percent',useGrouping:true,minimumFractionDigits:pp[1]?pp[1].length:0,maximumFractionDigits:pp[1]?pp[1].length:0}).format(pn/100)}
 m=s.match(/^(\d+)\s+calculators$/i);if(m)return m[1]+' '+(m[1]==='1'?'calculadora':'calculadoras');
 m=s.match(/^(\d+)[–-](\d+)\s+of\s+(\d+)\s+calculators$/i);if(m)return m[1]+'–'+m[2]+' de '+m[3]+' calculadoras';
 m=s.match(/^Page\s+(\d+)\s+of\s+(\d+)$/i);if(m)return 'Página '+m[1]+' de '+m[2];
 m=s.match(/^Page\s+(\d+)$/i);if(m)return 'Página '+m[1];

 // Compound durations and comparisons.
 m=s.match(/^(\d+(?:[.,]\d+)?)\s+yrs?\s+(\d+(?:[.,]\d+)?)\s+mo$/i);if(m)return m[1]+' años '+m[2]+' meses';
 m=s.match(/^(\d+(?:[.,]\d+)?)\s+years?,\s*(\d+(?:[.,]\d+)?)\s+months?,\s*(\d+(?:[.,]\d+)?)\s+days?$/i);if(m)return m[1]+' años, '+m[2]+' meses y '+m[3]+' días';
 m=s.match(/^(\d+(?:[.,]\d+)?)\s+weeks?,\s*(\d+(?:[.,]\d+)?)\s+days?$/i);if(m)return m[1]+' semanas y '+m[2]+' días';
 m=s.match(/^(\d+(?:[.,]\d+)?)\s+months?\s+vs\s+(\d+(?:[.,]\d+)?)\s+months?$/i);if(m)return m[1]+' meses frente a '+m[2]+' meses';
 m=s.match(/^(\d+(?:[.,]\d+)?)\s+years?\s+old$/i);if(m)return m[1]+' años de edad';
 m=s.match(/^About\s+(.+?)\s+years?$/i);if(m)return 'Aproximadamente '+m[1]+' años';
 m=s.match(/^(.+?)\s+years?$/i);if(m)return m[1]+' años';
 m=s.match(/^(.+?)\s+months?$/i);if(m)return m[1]+' meses';
 m=s.match(/^(.+?)\s+weeks?$/i);if(m)return m[1]+' semanas';
 m=s.match(/^([+-]?.+?)\s+days?$/i);if(m)return m[1]+' días';
 m=s.match(/^(.+?)\s+hours?$/i);if(m)return m[1]+' horas';
 m=s.match(/^(.+?)\s+minutes?$/i);if(m)return m[1]+' minutos';
 m=s.match(/^(.+?)\s+seconds?$/i);if(m)return m[1]+' segundos';
 m=s.match(/^(.+?)\s+hr\s+(.+?)\s+min$/i);if(m)return m[1]+' h '+m[2]+' min';
 // Area, volume, count and measurement wording. Standard symbols remain unchanged.
 m=s.match(/^(.+?)\s+sq ft$/i);if(m)return m[1]+' pies²';
 m=s.match(/^(.+?)\s+sq yd$/i);if(m)return m[1]+' yardas²';
 m=s.match(/^(.+?)\s+sq ft-coats$/i);if(m)return m[1]+' pies²-capa';
 m=s.match(/^(.+?)\s+square units$/i);if(m)return m[1]+' unidades cuadradas';
 m=s.match(/^(.+?)\s+cubic units$/i);if(m)return m[1]+' unidades cúbicas';
 m=s.match(/^(.+?)\s+cubic yards$/i);if(m)return m[1]+' yardas cúbicas';
 m=s.match(/^(.+?)\s+cubic feet$/i);if(m)return m[1]+' pies cúbicos';
 m=s.match(/^(.+?)\s+squares$/i);if(m)return m[1]+' cuadrados de techado';
 m=s.match(/^(.+?)\s+US tons$/i);if(m)return m[1]+' toneladas estadounidenses';
 m=s.match(/^(.+?)\s+tons$/i);if(m)return m[1]+' toneladas';
 m=s.match(/^(.+?)\s+miles$/i);if(m)return m[1]+' millas';
 m=s.match(/^(.+?)\s+gallons$/i);if(m)return m[1]+' galones';
 m=s.match(/^(.+?)\s+units$/i);if(m)return m[1]+' unidades';
 m=s.match(/^(.+?)\s+bags$/i);if(m)return m[1]+' sacos';
 m=s.match(/^(.+?)\s+calories(?:\/day)?$/i);if(m)return m[1]+' calorías'+(/\/day/i.test(s)?'/día':'');
 m=s.match(/^(.+?)\s+clicks$/i);if(m)return m[1]+' clics';
 m=s.match(/^(.+?)\s+nights$/i);if(m)return m[1]+' noches';
 m=s.match(/^(.+?)\s+claims$/i);if(m)return m[1]+' reclamaciones';
 m=s.match(/^(.+?)\s+agents$/i);if(m)return m[1]+' agentes';
 m=s.match(/^(.+?)\s+orders$/i);if(m)return m[1]+' pedidos';
 m=s.match(/^(.+?)\s+visitors$/i);if(m)return m[1]+' visitantes';
 m=s.match(/^(.+?)\s+workdays$/i);if(m)return m[1]+' jornadas laborales';
 m=s.match(/^(.+?)\s+kcal\/day$/i);if(m)return m[1]+' kcal/día';
 m=s.match(/^(.+?)\s+([gm]L|L)\/day$/i);if(m)return m[1]+' '+m[2]+'/día';
 m=s.match(/^(.+?)\s+cups\/day$/i);if(m)return m[1]+' tazas/día';
 m=s.match(/^(.+?)\s+cups$/i);if(m)return m[1]+' tazas';
 m=s.match(/^(.+?)\s+bottles\/day$/i);if(m)return m[1]+' botellas/día';
 m=s.match(/^(.+?)\s+g\/day$/i);if(m)return m[1]+' g/día';
 m=s.match(/^(.+?)\s+g\/meal$/i);if(m)return m[1]+' g/comida';
 m=s.match(/^(.+?)\s+g\/kg\/day$/i);if(m)return m[1]+' g/kg/día';
 m=s.match(/^(.+?)\s+kWh\/day$/i);if(m)return m[1]+' kWh/día';
 m=s.match(/^(.+?)\s+lb\/week$/i);if(m)return m[1]+' lb/semana';
 m=s.match(/^(.+?)\s+cents\/point$/i);if(m)return m[1]+' centavos/punto';
 m=s.match(/^(.+?)\s+per unit$/i);if(m)return m[1]+' por unidad';
 m=s.match(/^(.+?)\s+per payment$/i);if(m)return m[1]+' por pago';
 m=s.match(/^(.+?)\s+per mile$/i);if(m)return m[1]+' por milla';
 m=s.match(/^(.+?)\s*\/\s*mile$/i);if(m)return m[1]+' / milla';
 m=s.match(/^(.+?)\s*\/\s*month$/i);if(m)return m[1]+' / mes';
 m=s.match(/^(.+?)\s*\/\s*hour$/i);if(m)return m[1]+' / hora';
 m=s.match(/^(.+?)\/hour$/i);if(m)return m[1]+'/hora';
 m=s.match(/^(.+?)\s+interest$/i);if(m)return m[1]+' de intereses';
 m=s.match(/^(.+?)\s+nights\s*\/\s*(.+?)\s+stays$/i);if(m)return m[1]+' noches / '+m[2]+' estancias';
 m=s.match(/^(.+?)\s+clicks\s*\/\s*(.+?)\s+conversions$/i);if(m)return m[1]+' clics / '+m[2]+' conversiones';
 m=s.match(/^(.+?)\s+and\s+(.+)$/i);if(m)return m[1]+' y '+m[2];
 // Context-sensitive finance and decision phrases.
 m=s.match(/^Refund\s+(.+)$/i);if(m)return 'Reembolso: '+m[1];
 m=s.match(/^(.+?)\s+premium savings$/i);if(m)return 'Ahorro en primas: '+m[1];
 m=s.match(/^Positive equity\s+(.+)$/i);if(m)return 'Patrimonio positivo: '+m[1];
 m=s.match(/^Deficiency\s+(.+)$/i);if(m)return 'Déficit: '+m[1];
 m=s.match(/^Shortage:\s*(.+)$/i);if(m)return 'Déficit: '+m[1];
 m=s.match(/^Under target\s+(.+)$/i);if(m)return 'Por debajo del objetivo en '+m[1];
 m=s.match(/^(?:Over|Above) target\s+(.+)$/i);if(m)return 'Por encima del objetivo en '+m[1];
 m=s.match(/^Marketplace by\s+(.+)$/i);if(m)return 'Marketplace cuesta '+m[1]+' menos';
 m=s.match(/^W-2 advantage\s+(.+)$/i);if(m)return 'Ventaja de W-2: '+m[1];
 m=s.match(/^Employee savings\s+(.+)$/i);if(m)return 'Ahorro con empleado: '+m[1];
 m=s.match(/^EV saves\s+(.+?)(?:\s*\/\s*year)?$/i);if(m)return 'El vehículo eléctrico ahorra '+m[1]+' al año';
 m=s.match(/^Annuity PV by\s+(.+)$/i);if(m)return 'El valor actual de la anualidad es mayor por '+m[1];
 m=s.match(/^Roth by\s+(.+)$/i);if(m)return 'Roth supera por '+m[1];
 m=s.match(/^Pension PV higher by\s+(.+)$/i);if(m)return 'El valor actual de la pensión es mayor por '+m[1];
 m=s.match(/^(.+?)\s+is lower by\s+(.+)$/i);if(m){var sub={repair:'Reparar',replace:'Reemplazar',buying:'Comprar',renting:'Alquilar'}[m[1].toLowerCase()]||m[1];return sub+' cuesta '+m[2]+' menos'}
 m=s.match(/^(.+?)\s+higher by\s+(.+)$/i);if(m)return m[1]+' es mayor por '+m[2];
 m=s.match(/^(.+?)\s+lower$/i);if(m)return m[1]+' menos';
 m=s.match(/^(.+?)\s+saved$/i);if(m){var inner=dynamic(m[1]);return 'Ahorro: '+(inner||m[1])};
 m=s.match(/^Lower deductible by\s+(.+)$/i);if(m)return 'Deducible menor por '+m[1];
 m=s.match(/^Lower deductible saves\s+(.+)$/i);if(m)return 'El deducible menor ahorra '+m[1];
 m=s.match(/^Home equity loan by\s+(.+)\/mo$/i);if(m)return 'Préstamo con garantía hipotecaria por '+m[1]+'/mes';
 m=s.match(/^(\d+(?:[.,]\d+)?)\s+from each end$/i);if(m)return m[1]+' de cada extremo';
 m=s.match(/^Same as unlimited$/i);if(m)return 'Igual que sin límite';
 m=s.match(/^No monthly break-even$/i);if(m)return 'Sin punto de equilibrio mensual';
 m=s.match(/^(.+?)\s+is prime$/i);if(m)return m[1]+' es primo';
 m=s.match(/^(\d+(?:[.,]\d+)?)%\s+—\s+verify lender rules$/i);if(m)return m[1]+' % — verifique las reglas del prestamista';
 m=s.match(/^x squared:$/i);if(m)return 'x al cuadrado:';
 m=s.match(/^x cubed:$/i);if(m)return 'x al cubo:';
 m=s.match(/^(.+?)\s+at\s+(.+?)%\s+APR$/i);if(m)return m[1]+' al '+m[2]+' % TAE';
 return null}
function composite(s){
 var t=s,keys=Object.keys(TITLES).sort(function(a,b){return b.length-a.length});for(var i=0;i<keys.length;i++)if(t.indexOf(keys[i])>=0)t=t.split(keys[i]).join(TITLES[keys[i]]);
 var monthKeys=Object.keys(MONTHS);for(var j=0;j<monthKeys.length;j++)t=t.replace(new RegExp('\\b'+monthKeys[j]+'\\b','g'),MONTHS[monthKeys[j]]);
 return t
}
function generic(s){if(!s)return s;var raw=String(s),norm=raw.replace(/\s+/g,' ').trim(),v;
 if(OVERRIDE[raw]!=null)v=OVERRIDE[raw];else if(OVERRIDE[norm]!=null)v=OVERRIDE[norm];
 else if(PAGE[raw]!=null)v=PAGE[raw];else if(PAGE[norm]!=null)v=PAGE[norm];
 else if(EXACT[raw]!=null)v=EXACT[raw];else if(EXACT[norm]!=null)v=EXACT[norm];
 else if(TITLES[raw]!=null)v=TITLES[raw];else if(TITLES[norm]!=null)v=TITLES[norm];
 else v=dynamic(norm);
 var dv=dynamic(norm);if(v!=null&&String(v).trim().toLowerCase()===norm.toLowerCase()&&dv!=null)v=dv;
 if(v==null){var c=composite(norm);v=c!==norm?c:raw}
 return polish(v)
}
function zhNumberDate(s){
 var m=s.match(/^(January|February|March|April|May|June|July|August|September|October|November|December)\s+(\d{1,2}),\s+(\d{4})$/);if(m)return m[3]+'年'+({January:1,February:2,March:3,April:4,May:5,June:6,July:7,August:8,September:9,October:10,November:11,December:12}[m[1]])+'月'+m[2]+'日';
 m=s.match(/^(January|February|March|April|May|June|July|August|September|October|November|December)\s+(\d{4})$/);if(m)return m[2]+'年'+({January:1,February:2,March:3,April:4,May:5,June:6,July:7,August:8,September:9,October:10,November:11,December:12}[m[1]])+'月';
 m=s.match(/^(Jan|Feb|Mar|Apr|May|Jun|Jul|Aug|Sep|Sept|Oct|Nov|Dec)\s+(\d{1,2}),\s+(\d{4})$/);if(m)return m[3]+'年'+({Jan:1,Feb:2,Mar:3,Apr:4,May:5,Jun:6,Jul:7,Aug:8,Sep:9,Sept:9,Oct:10,Nov:11,Dec:12}[m[1]])+'月'+m[2]+'日';
 m=s.match(/^(Jan|Feb|Mar|Apr|May|Jun|Jul|Aug|Sep|Sept|Oct|Nov|Dec)\s+(\d{1,2}),\s+(\d{4})\s+[–-]\s+(Jan|Feb|Mar|Apr|May|Jun|Jul|Aug|Sep|Sept|Oct|Nov|Dec)\s+(\d{1,2}),\s+(\d{4})$/);if(m){var z={Jan:1,Feb:2,Mar:3,Apr:4,May:5,Jun:6,Jul:7,Aug:8,Sep:9,Sept:9,Oct:10,Nov:11,Dec:12};return m[3]+'年'+z[m[1]]+'月'+m[2]+'日 – '+m[6]+'年'+z[m[4]]+'月'+m[5]+'日'}
 return null
}
function zhDynamic(s){var m,d=zhNumberDate(s);if(d)return d;
 var zd={Monday:'星期一',Tuesday:'星期二',Wednesday:'星期三',Thursday:'星期四',Friday:'星期五',Saturday:'星期六',Sunday:'星期日'};if(zd[s])return zd[s];
 m=s.match(/^\$(-?[0-9,]+(?:\.[0-9]+)?)$/);if(m&&m[1].indexOf('.')<0&&m[1].indexOf(',')>=0&&!/^-?[1-9]\d{0,2}(,\d{3})+$/.test(m[1]))m=null;if(m){var cp=m[1].split('.'),cn=Number(m[1].replace(/,/g,''));if(Number.isFinite(cn))return new Intl.NumberFormat('zh-CN',{style:'currency',currency:'USD',currencyDisplay:'narrowSymbol',useGrouping:true,minimumFractionDigits:cp[1]?cp[1].length:0,maximumFractionDigits:cp[1]?cp[1].length:0}).format(cn)}
 m=s.match(/^(-?[0-9,]+(?:\.[0-9]+)?)\s*%$/);if(m&&m[1].indexOf('.')<0&&m[1].indexOf(',')>=0&&!/^-?[1-9]\d{0,2}(,\d{3})+$/.test(m[1]))m=null;if(m){var pp=m[1].split('.'),pn=Number(m[1].replace(/,/g,''));if(Number.isFinite(pn))return new Intl.NumberFormat('zh-CN',{style:'percent',useGrouping:true,minimumFractionDigits:pp[1]?pp[1].length:0,maximumFractionDigits:pp[1]?pp[1].length:0}).format(pn/100)}
 m=s.match(/^(\d+)\s+calculators$/i);if(m)return m[1]+' 个计算器';
 m=s.match(/^(\d+)[–-](\d+)\s+of\s+(\d+)\s+calculators$/i);if(m)return '第 '+m[1]+'–'+m[2]+' 个，共 '+m[3]+' 个计算器';
 m=s.match(/^Page\s+(\d+)\s+of\s+(\d+)$/i);if(m)return '第 '+m[1]+' 页，共 '+m[2]+' 页';
 m=s.match(/^Page\s+(\d+)$/i);if(m)return '第 '+m[1]+' 页';
 m=s.match(/^(\d+(?:[.,]\d+)?)\s+yrs?\s+(\d+(?:[.,]\d+)?)\s+mo$/i);if(m)return m[1]+' 年 '+m[2]+' 个月';
 m=s.match(/^(\d+(?:[.,]\d+)?)\s+years?,\s*(\d+(?:[.,]\d+)?)\s+months?,\s*(\d+(?:[.,]\d+)?)\s+days?$/i);if(m)return m[1]+' 年 '+m[2]+' 个月 '+m[3]+' 天';
 m=s.match(/^(\d+(?:[.,]\d+)?)\s+weeks?,\s*(\d+(?:[.,]\d+)?)\s+days?$/i);if(m)return m[1]+' 周 '+m[2]+' 天';
 m=s.match(/^(\d+(?:[.,]\d+)?)\s+months?\s+vs\s+(\d+(?:[.,]\d+)?)\s+months?$/i);if(m)return m[1]+' 个月与 '+m[2]+' 个月对比';
 m=s.match(/^(\d+(?:[.,]\d+)?)\s+years?\s+old$/i);if(m)return m[1]+' 岁';
 m=s.match(/^About\s+(.+?)\s+years?$/i);if(m)return '约 '+m[1]+' 年';
 m=s.match(/^(.+?)\s+years?$/i);if(m)return m[1]+' 年';
 m=s.match(/^(.+?)\s+months?$/i);if(m)return m[1]+' 个月';
 m=s.match(/^(.+?)\s+weeks?$/i);if(m)return m[1]+' 周';
 m=s.match(/^([+-]?.+?)\s+days?$/i);if(m)return m[1]+' 天';
 m=s.match(/^(.+?)\s+hours?$/i);if(m)return m[1]+' 小时';
 m=s.match(/^(.+?)\s+minutes?$/i);if(m)return m[1]+' 分钟';
 m=s.match(/^(.+?)\s+seconds?$/i);if(m)return m[1]+' 秒';
 m=s.match(/^(.+?)\s+hr\s+(.+?)\s+min$/i);if(m)return m[1]+' 小时 '+m[2]+' 分钟';
 var units=[[/^(.+?)\s+sq ft$/i,' 平方英尺'],[/^(.+?)\s+sq yd$/i,' 平方码'],[/^(.+?)\s+sq ft-coats$/i,' 平方英尺·涂层'],[/^(.+?)\s+square units$/i,' 平方单位'],[/^(.+?)\s+cubic units$/i,' 立方单位'],[/^(.+?)\s+cubic yards$/i,' 立方码'],[/^(.+?)\s+cubic feet$/i,' 立方英尺'],[/^(.+?)\s+squares$/i,' 屋面平方'],[/^(.+?)\s+US tons$/i,' 美制吨'],[/^(.+?)\s+tons$/i,' 吨'],[/^(.+?)\s+miles$/i,' 英里'],[/^(.+?)\s+gallons$/i,' 加仑'],[/^(.+?)\s+units$/i,' 个单位'],[/^(.+?)\s+bags$/i,' 袋'],[/^(.+?)\s+clicks$/i,' 次点击'],[/^(.+?)\s+nights$/i,' 晚'],[/^(.+?)\s+claims$/i,' 件索赔'],[/^(.+?)\s+agents$/i,' 名代理人'],[/^(.+?)\s+orders$/i,' 笔订单'],[/^(.+?)\s+visitors$/i,' 名访客'],[/^(.+?)\s+workdays$/i,' 个工作日']];
 for(var i=0;i<units.length;i++){m=s.match(units[i][0]);if(m)return m[1]+units[i][1]}
 m=s.match(/^(.+?)\s+calories(?:\/day)?$/i);if(m)return m[1]+' 千卡'+(/\/day/i.test(s)?'/天':'');
 m=s.match(/^(.+?)\s+kcal\/day$/i);if(m)return m[1]+' kcal/天';
 m=s.match(/^(.+?)\s+([gm]L|L)\/day$/i);if(m)return m[1]+' '+m[2]+'/天';
 m=s.match(/^(.+?)\s+cups\/day$/i);if(m)return m[1]+' 杯/天';
 m=s.match(/^(.+?)\s+cups$/i);if(m)return m[1]+' 杯';
 m=s.match(/^(.+?)\s+bottles\/day$/i);if(m)return m[1]+' 瓶/天';
 m=s.match(/^(.+?)\s+g\/day$/i);if(m)return m[1]+' 克/天';
 m=s.match(/^(.+?)\s+g\/meal$/i);if(m)return m[1]+' 克/餐';
 m=s.match(/^(.+?)\s+g\/kg\/day$/i);if(m)return m[1]+' 克/千克/天';
 m=s.match(/^(.+?)\s+kWh\/day$/i);if(m)return m[1]+' kWh/天';
 m=s.match(/^(.+?)\s+lb\/week$/i);if(m)return m[1]+' 磅/周';
 m=s.match(/^(.+?)\s+cents\/point$/i);if(m)return m[1]+' 美分/积分';
 m=s.match(/^(.+?)\s+per unit$/i);if(m)return m[1]+'/单位';
 m=s.match(/^(.+?)\s+per payment$/i);if(m)return m[1]+'/期还款';
 m=s.match(/^(.+?)\s+per mile$/i);if(m)return m[1]+'/英里';
 m=s.match(/^(.+?)\s*\/\s*mile$/i);if(m)return m[1]+'/英里';
 m=s.match(/^(.+?)\s*\/\s*month$/i);if(m)return m[1]+'/月';
 m=s.match(/^(.+?)\s*\/\s*hour$/i);if(m)return m[1]+'/小时';
 m=s.match(/^(.+?)\/hour$/i);if(m)return m[1]+'/小时';
 m=s.match(/^(.+?)\s+interest$/i);if(m)return m[1]+' 利息';
 m=s.match(/^(.+?)\s+nights\s*\/\s*(.+?)\s+stays$/i);if(m)return m[1]+' 晚 / '+m[2]+' 次入住';
 m=s.match(/^(.+?)\s+clicks\s*\/\s*(.+?)\s+conversions$/i);if(m)return m[1]+' 次点击 / '+m[2]+' 次转化';
 m=s.match(/^Refund\s+(.+)$/i);if(m)return '退款：'+m[1];
 m=s.match(/^(.+?)\s+premium savings$/i);if(m)return '保费节省额：'+m[1];
 m=s.match(/^Positive equity\s+(.+)$/i);if(m)return '正净值：'+m[1];
 m=s.match(/^Deficiency\s+(.+)$/i);if(m)return '不足额：'+m[1];
 m=s.match(/^Shortage:\s*(.+)$/i);if(m)return '缺口：'+m[1];
 m=s.match(/^Under target\s+(.+)$/i);if(m)return '低于目标 '+m[1];
 m=s.match(/^(?:Over|Above) target\s+(.+)$/i);if(m)return '高于目标 '+m[1];
 m=s.match(/^Marketplace by\s+(.+)$/i);if(m)return '市场方案低 '+m[1];
 m=s.match(/^W-2 advantage\s+(.+)$/i);if(m)return 'W-2 雇员优势：'+m[1];
 m=s.match(/^Employee savings\s+(.+)$/i);if(m)return '雇员方案节省：'+m[1];
 m=s.match(/^EV saves\s+(.+?)(?:\s*\/\s*year)?$/i);if(m)return '电动车每年节省 '+m[1];
 m=s.match(/^Annuity PV by\s+(.+)$/i);if(m)return '年金现值高出 '+m[1];
 m=s.match(/^Roth by\s+(.+)$/i);if(m)return 'Roth 方案高出 '+m[1];
 m=s.match(/^Pension PV higher by\s+(.+)$/i);if(m)return '养老金现值高出 '+m[1];
 m=s.match(/^(.+?)\s+is lower by\s+(.+)$/i);if(m){var sub={repair:'维修',replace:'更换',buying:'购买',renting:'租赁'}[m[1].toLowerCase()]||translateZh(m[1]);return sub+'低 '+m[2]}
 m=s.match(/^(.+?)\s+higher by\s+(.+)$/i);if(m)return translateZh(m[1])+'高出 '+m[2];
 m=s.match(/^(.+?)\s+lower$/i);if(m)return translateZh(m[1])+'更低';
 m=s.match(/^(.+?)\s+saved$/i);if(m)return '节省：'+(zhDynamic(m[1])||m[1]);
 m=s.match(/^Lower deductible by\s+(.+)$/i);if(m)return '免赔额低 '+m[1];
 m=s.match(/^Lower deductible saves\s+(.+)$/i);if(m)return '较低免赔额可节省 '+m[1];
 m=s.match(/^Home equity loan by\s+(.+)\/mo$/i);if(m)return '房屋净值贷款每月高出 '+m[1];
 m=s.match(/^(\d+(?:[.,]\d+)?)\s+from each end$/i);if(m)return '每端 '+m[1];
 if(/^Same as unlimited$/i.test(s))return '与无限制相同';
 if(/^No monthly break-even$/i.test(s))return '无月度盈亏平衡点';
 m=s.match(/^(.+?)\s+is prime$/i);if(m)return m[1]+' 是质数';
 m=s.match(/^(\d+(?:[.,]\d+)?)%\s+—\s+verify lender rules$/i);if(m)return m[1]+'% — 请核实贷款机构规定';
 if(/^x squared:$/i.test(s))return 'x 的平方：';
 if(/^x cubed:$/i.test(s))return 'x 的立方：';
 m=s.match(/^(.+?)\s+at\s+(.+?)%\s+APR$/i);if(m)return m[1]+'，APR 为 '+m[2]+'%';
 return null
}
function translateZh(s){if(!s)return s;var raw=String(s),norm=raw.replace(/\s+/g,' ').trim(),v;
 if(Object.prototype.hasOwnProperty.call(ZH,raw))v=ZH[raw];else if(Object.prototype.hasOwnProperty.call(ZH,norm))v=ZH[norm];else v=zhDynamic(norm);
 return v==null?raw:v
}
function filDynamic(s){var m;m=s.match(/^(\d+(?:[.,]\d+)?)\s+yrs?\s+(\d+(?:[.,]\d+)?)\s+mo$/i);if(m)return m[1]+' taon '+m[2]+' buwan';m=s.match(/^(Repair|Replace) is lower by\s+(.+)$/);if(m)return (m[1]==='Repair'?'Mas mababa ang repair ng ':'Mas mababa ang pagpapalit ng ')+m[2];m=s.match(/^Contractor savings\s+(.+)$/i);if(m)return 'Mas matipid ang contractor: '+m[1];m=s.match(/^Employee savings\s+(.+)$/i);if(m)return 'Mas matipid ang empleyado: '+m[1];m=s.match(/^Above target\s+(.+)$/i);if(m)return 'Lampas sa target: '+m[1];m=s.match(/^Below target\s+(.+)$/i);if(m)return 'Mas mababa sa target: '+m[1];
 m=s.match(/^\$(-?[0-9,]+(?:\.[0-9]+)?)$/);if(m&&m[1].indexOf('.')<0&&m[1].indexOf(',')>=0&&!/^-?[1-9]\d{0,2}(,\d{3})+$/.test(m[1]))m=null;if(m){var cp=m[1].split('.'),cn=Number(m[1].replace(/,/g,''));if(Number.isFinite(cn))return new Intl.NumberFormat('fil-PH',{style:'currency',currency:'USD',currencyDisplay:'narrowSymbol',useGrouping:true,minimumFractionDigits:cp[1]?cp[1].length:0,maximumFractionDigits:cp[1]?cp[1].length:0}).format(cn)}
 m=s.match(/^(-?[0-9,]+(?:\.[0-9]+)?)\s*%$/);if(m&&m[1].indexOf('.')<0&&m[1].indexOf(',')>=0&&!/^-?[1-9]\d{0,2}(,\d{3})+$/.test(m[1]))m=null;if(m){var pp=m[1].split('.'),pn=Number(m[1].replace(/,/g,''));if(Number.isFinite(pn))return new Intl.NumberFormat('fil-PH',{style:'percent',useGrouping:true,minimumFractionDigits:pp[1]?pp[1].length:0,maximumFractionDigits:pp[1]?pp[1].length:0}).format(pn/100)}
 m=s.match(/^(January|February|March|April|May|June|July|August|September|October|November|December)\s+(\d{1,2}),\s+(\d{4})$/);if(m){var mn={January:0,February:1,March:2,April:3,May:4,June:5,July:6,August:7,September:8,October:9,November:10,December:11};return new Intl.DateTimeFormat('fil-PH',{year:'numeric',month:'long',day:'numeric'}).format(new Date(Number(m[3]),mn[m[1]],Number(m[2])))}
 m=s.match(/^(January|February|March|April|May|June|July|August|September|October|November|December)\s+(\d{4})$/);if(m){var mn2={January:0,February:1,March:2,April:3,May:4,June:5,July:6,August:7,September:8,October:9,November:10,December:11};return new Intl.DateTimeFormat('fil-PH',{year:'numeric',month:'long'}).format(new Date(Number(m[2]),mn2[m[1]],1))}
 m=s.match(/^(-?[0-9,]+(?:\.[0-9]+)?)\s+hr\s+(-?[0-9,]+(?:\.[0-9]+)?)\s+min$/i);if(m)return m[1]+' oras '+m[2]+' minuto';
 m=s.match(/^No mode$/i);if(m)return 'Walang pinakamadalas na halaga (mode)';
 m=s.match(/^(.+?)\s+interest$/i);if(m)return m[1]+' interes';
 m=s.match(/^([0-9][0-9,]*)\s+calculators?$/i);if(m)return m[1]+' na calculator';
 m=s.match(/^([0-9][0-9,]*)[–-]([0-9][0-9,]*)\s+of\s+([0-9][0-9,]*)\s+calculators$/i);if(m)return m[1]+'–'+m[2]+' sa '+m[3]+' na calculator';
 m=s.match(/^Page\s+(\d+)\s+of\s+(\d+)$/i);if(m)return 'Pahina '+m[1]+' sa '+m[2];
 m=s.match(/^Page\s+(\d+)$/i);if(m)return 'Pahina '+m[1];
 var units=[[/^(.+?)\s+years?$/i,' taon'],[/^(.+?)\s+months?$/i,' buwan'],[/^(.+?)\s+weeks?$/i,' linggo'],[/^(.+?)\s+days?$/i,' araw'],[/^(.+?)\s+hours?$/i,' oras'],[/^(.+?)\s+minutes?$/i,' minuto'],[/^(.+?)\s+seconds?$/i,' segundo'],[/^(.+?)\s+miles?$/i,' milya'],[/^(.+?)\s+gallons?$/i,' gallon'],[/^(.+?)\s+nights?$/i,' gabi'],[/^(.+?)\s+claims?$/i,' claim'],[/^(.+?)\s+orders?$/i,' order'],[/^(.+?)\s+visitors?$/i,' bisita'],[/^(.+?)\s+workdays?$/i,' araw ng trabaho']];
 for(var i=0;i<units.length;i++){m=s.match(units[i][0]);if(m)return m[1]+units[i][1]}
 m=s.match(/^(.+?)\s+sq ft$/i);if(m)return m[1]+' sq ft';
 m=s.match(/^(.+?)\s+sq yd$/i);if(m)return m[1]+' sq yd';
 m=s.match(/^(.+?)\s+per month$/i);if(m)return m[1]+' bawat buwan';
 m=s.match(/^(.+?)\s+per year$/i);if(m)return m[1]+' bawat taon';
 m=s.match(/^(.+?)\s+per hour$/i);if(m)return m[1]+' bawat oras';
 m=s.match(/^(.+?)\s+per mile$/i);if(m)return m[1]+' bawat milya';
 m=s.match(/^(.+?)\s+per unit$/i);if(m)return m[1]+' bawat yunit';
 return null
}
function filSanitize(value){
 var s=String(value==null?'':value);
 s=s.replace(/pangunahing\s*\.\s*pahina/gi,'pangunahing pahina');
 s=s.replace(/\b([0-9][0-9,]*)\s+calculator(s)?\b/gi,'$1 na calculator');
 s=s.replace(/\bna\s+na\s+calculator\b/gi,'na calculator');
 s=s.replace(/[ \t]+([,.;:!?])/g,'$1').replace(/\s{2,}/g,' ');
 return s;
}
function translateFil(s){if(!s)return s;var raw=String(s),norm=raw.replace(/\s+/g,' ').trim(),v;if(Object.prototype.hasOwnProperty.call(FIL_ROOT,raw))v=FIL_ROOT[raw];else if(Object.prototype.hasOwnProperty.call(FIL_ROOT,norm))v=FIL_ROOT[norm];else if(Object.prototype.hasOwnProperty.call(FIL,raw))v=FIL[raw];else if(Object.prototype.hasOwnProperty.call(FIL,norm))v=FIL[norm];else v=filDynamic(norm);return filSanitize(v==null?raw:v)}
function reviewedUiText(s,to){
 var shared={
  'Back to home':{es:'Volver al inicio','zh-CN':'返回首页',fil:'Bumalik sa pangunahing pahina'},
  'All Calculators':{es:'Todas las calculadoras','zh-CN':'全部计算器',fil:'Lahat ng calculator'},
  'Language':{es:'Idioma','zh-CN':'语言',fil:'Wika'},
  'Switch to dark mode':{es:'Cambiar al modo oscuro','zh-CN':'切换到深色模式',fil:'Lumipat sa madilim na tema'},
  'Switch to light mode':{es:'Cambiar al modo claro','zh-CN':'切换到浅色模式',fil:'Lumipat sa maliwanag na tema'},
  'Date of birth':{'zh-CN':'出生日期'},
  'Age Calculator – Exact Age in Years, Months and Days | Daily Calculator Hub':{fil:'Calculator ng Edad – Eksaktong Edad sa Taon, Buwan at Araw | Daily Calculator Hub'},
  'Save this calculator to favorites':{es:'Guardar esta calculadora en favoritos','zh-CN':'将此计算器加入收藏',fil:'Idagdag ang calculator na ito sa mga paborito'},
  'Age is calculated from the selected birth date through the selected comparison date.':{fil:'Kinakalkula ang edad mula sa napiling petsa ng kapanganakan hanggang sa napiling petsa ng paghahambing.'},
  'Pregnancy Due Date Calculator':{fil:'Calculator ng Inaasahang Petsa ng Panganganak'},
  'Open Pregnancy Due Date Calculator':{fil:'Buksan ang Calculator ng Inaasahang Petsa ng Panganganak'}
 };
 if(shared[s]&&shared[s][to])return shared[s][to];
 var age=s.match(/^(\d+) years?,\s*(\d+) months?,\s*(\d+) days?$/i);
 if(age&&to==='en')return age[1]+' year'+(Number(age[1])===1?'':'s')+', '+age[2]+' month'+(Number(age[2])===1?'':'s')+', '+age[3]+' day'+(Number(age[3])===1?'':'s');
 if(age&&to==='es')return age[1]+(Number(age[1])===1?' año, ':' años, ')+age[2]+(Number(age[2])===1?' mes y ':' meses y ')+age[3]+(Number(age[3])===1?' día':' días');
 if(age&&to==='fil')return age[1]+' taon, '+age[2]+' buwan, '+age[3]+' araw';
 var updated=s.match(/^(Last updated:|Updated) (January|February|March|April|May|June|July|August|September|October|November|December) (\d{1,2}), (\d{4})$/);
 if(updated&&to!=='en'){
  var month=['January','February','March','April','May','June','July','August','September','October','November','December'].indexOf(updated[2]);
  var date=new Date(Date.UTC(Number(updated[4]),month,Number(updated[3])));
  var locale=to==='es'?'es-ES':to==='zh-CN'?'zh-CN':'fil-PH';
  var prefix=to==='es'?(updated[1]==='Updated'?'Actualizado: ':'Última actualización: '):to==='zh-CN'?'更新日期：':'Huling na-update: ';
  return prefix+new Intl.DateTimeFormat(locale,{year:'numeric',month:'long',day:'numeric',timeZone:'UTC'}).format(date);
 }
 return null;
}
function translateFor(value,to){var m=String(value).match(/^(\s*)([\s\S]*?)(\s*)$/),core=m?m[2]:String(value),reviewed=reviewedUiText(core,to),translated=reviewed!==null?reviewed:to==='es'?generic(core):(to==='zh-CN'?translateZh(core):(to==='fil'?translateFil(core):core));return(m?m[1]:'')+translated+(m?m[3]:'')}
function translateCore(value){return translateFor(value,'es')}
function skipNode(n){var p=n.parentElement;if(!p)return true;return !!p.closest('script,style,noscript,code,pre,textarea,[data-dch-no-i18n],.adsbygoogle')}
function currentIsTranslation(cur,rec){return cur===rec.en||cur===rec.es||cur===rec.zh||cur===rec.fil}
function updateTextSource(rec,cur){if(!currentIsTranslation(cur,rec)){rec.en=cur;rec.es=null;rec.zh=null;rec.fil=null}}
function zhContextText(n,en,val){var core=String(en||'').trim();if(core==='Home'){var p=n&&n.parentElement,isCategory=p&&((p.tagName==='OPTION'&&String(p.value||'').toLowerCase()==='home')||(p.closest&&p.closest('[data-category="home"],[data-dch-category="home"]')));if(isCategory)return '家居与装修';return '首页'}return val}
function filContextText(n,en,val){var core=String(en||'').trim(),p=n&&n.parentElement;if(/^(?:←\s*)?Back(?:\s+to)?\s+home\.?$/i.test(core))return /^←/.test(core)?'← Bumalik sa pangunahing pahina':'Bumalik sa pangunahing pahina';if(core==='Home'){if(p&&p.closest&&p.closest('.breadcrumbs,.breadcrumb,[aria-label="Breadcrumb"]'))return 'Pangunahing pahina';if(p&&((p.tagName==='OPTION'&&String(p.value||'').toLowerCase()==='home')||(p.closest&&p.closest('[data-category="home"],[data-dch-category="home"],.category-card,.category-tile'))))return 'Tahanan';if(p&&p.tagName==='A'){var h=String(p.getAttribute('href')||'').split('#')[0].split('?')[0];if(h===''||h==='index.html'||h==='/')return 'Pangunahing pahina'}return 'Tahanan'}return val}
function applyTextNode(n,to){if(skipNode(n)||!n.nodeValue||!n.nodeValue.trim())return;var rec=originalText.get(n),cur=n.nodeValue;if(!rec){rec={en:cur,es:null,zh:null,fil:null};originalText.set(n,rec)}else updateTextSource(rec,cur);var val=to==='es'?(rec.es||(rec.es=translateFor(rec.en,'es'))):to==='zh-CN'?(rec.zh||(rec.zh=translateFor(rec.en,'zh-CN'))):to==='fil'?(rec.fil||(rec.fil=translateFor(rec.en,'fil'))):rec.en;if(to==='zh-CN'){val=zhContextText(n,rec.en,val);rec.zh=val}if(to==='fil'){val=filContextText(n,rec.en,val);rec.fil=val}if(cur!==val)n.nodeValue=val}
var ATTRS=['placeholder','aria-label','title','alt'];
function observeMutations(){if(observer&&document.body)observer.observe(document.body,{subtree:true,childList:true,characterData:true,attributes:true,attributeFilter:ATTRS.concat(['value'])})}
function pauseMutations(){if(observer)observer.disconnect()}
function shouldTranslateValue(el){return el&&el.tagName==='INPUT'&&/^(button|submit|reset)$/i.test(el.type||'')}
function applyAttrs(el,to){if(!el.getAttribute||el.closest('[data-dch-no-i18n],.adsbygoogle'))return;var rec=originalAttrs.get(el);if(!rec){rec={};originalAttrs.set(el,rec)}var attrs=shouldTranslateValue(el)?ATTRS.concat(['value']):ATTRS;for(var i=0;i<attrs.length;i++){var a=attrs[i],cur=el.getAttribute(a);if(cur==null||!cur.trim())continue;if(!rec[a])rec[a]={en:cur,es:null,zh:null,fil:null};else updateTextSource(rec[a],cur);var val=to==='es'?(rec[a].es||(rec[a].es=translateFor(rec[a].en,'es'))):to==='zh-CN'?(rec[a].zh||(rec[a].zh=translateFor(rec[a].en,'zh-CN'))):to==='fil'?(rec[a].fil||(rec[a].fil=translateFor(rec[a].en,'fil'))):rec[a].en;if(cur!==val)el.setAttribute(a,val)}}
function walk(root,to){if(!root)return;if(root.nodeType===3){applyTextNode(root,to);return}if(root.nodeType!==1&&root.nodeType!==9&&root.nodeType!==11)return;if(root.nodeType===1)applyAttrs(root,to);var w=document.createTreeWalker(root,NodeFilter.SHOW_ELEMENT|NodeFilter.SHOW_TEXT),n;while(n=w.nextNode()){if(n.nodeType===3)applyTextNode(n,to);else applyAttrs(n,to)}}
function setMetadata(to){var title=document.title;if(!window.__dchTitleEn)window.__dchTitleEn=title;document.title=translateFor(window.__dchTitleEn,to);var meta=document.querySelector('meta[name="description"]');if(meta){if(!meta.dataset.dchEn)meta.dataset.dchEn=meta.content||'';meta.content=translateFor(meta.dataset.dchEn,to)}}
function syncControl(){var s=document.getElementById('dchLanguageSelect');if(s&&s.value!==lang)s.value=lang;var w=document.querySelector('.dch-language-control');if(w)w.setAttribute('aria-label',lang==='es'?'Seleccionar idioma':lang==='zh-CN'?'选择语言':lang==='fil'?'Pumili ng wika':'Select language')}
function apply(next,notify){lang=normalizeLanguage(next);pauseMutations();busy=true;try{document.documentElement.lang=lang;document.body&&document.body.classList.toggle('dch-lang-es',lang==='es');document.body&&document.body.classList.toggle('dch-lang-zh',lang==='zh-CN');document.body&&document.body.classList.toggle('dch-lang-fil',lang==='fil');walk(document.body,lang);setMetadata(lang)}finally{busy=false;observeMutations()}syncControl();if(notify!==false)document.dispatchEvent(new CustomEvent('dch:languagechange',{detail:{language:lang,locale:getLocale()}}))}
function mount(){if(document.getElementById('dchLanguageSelect'))return;var wrap=document.createElement('label');wrap.className='dch-language-control';wrap.setAttribute('aria-label',lang==='es'?'Seleccionar idioma':lang==='zh-CN'?'选择语言':lang==='fil'?'Pumili ng wika':'Select language');wrap.innerHTML='<span class="sr-only" style="position:absolute;width:1px;height:1px;overflow:hidden;clip:rect(0,0,0,0)">Language</span><select class="dch-language-select" id="dchLanguageSelect"><option value="en">English</option><option value="es">Español</option><option value="zh-CN">简体中文</option><option value="fil">Filipino (Beta)</option></select>';var target=document.querySelector('.header-actions,.topin,.site-header .inner,.header-inner,.v167-header-actions,header nav,header');if(target)target.appendChild(wrap);var select=wrap.querySelector('select');select.value=lang;select.addEventListener('change',function(){var x=normalizeLanguage(this.value);if(window.DCHI18NLoader&&window.DCHI18NLoader.changeLanguage){window.DCHI18NLoader.changeLanguage(x);return;}try{localStorage.setItem(KEY,x)}catch(e){}apply(x,true)})}
var searchReverseCache=null,reverseQueryCache={};
function buildSearchReverse(){if(searchReverseCache)return searchReverseCache;var rev={},maps=[OVERRIDE,PAGE,EXACT,TITLES,FIL];for(var mi=0;mi<maps.length;mi++)Object.keys(maps[mi]).forEach(function(k){var v=String(maps[mi][k]||'').trim().toLowerCase();if(v&&!rev[v])rev[v]=k});Object.keys(ZH).forEach(function(k){var v=String(ZH[k]||'').trim().toLowerCase();if(v&&v!==String(k).trim().toLowerCase()&&!rev[v])rev[v]=k;var zshort=v.replace(/(?:计算器|换算器|估算器|生成器)(?:\s*[→：:]?)$/,'').trim(),eshort=String(k).replace(/(?: Calculator| Converter| Estimator| Generator)(?:\s*[→:]?)$/i,'').trim();if(zshort&&zshort!==v&&eshort&&!rev[zshort])rev[zshort]=eshort});var keys=Object.keys(rev).sort(function(a,b){return b.length-a.length}),byFirst={};for(var i=0;i<keys.length;i++){var f=keys[i].charAt(0);(byFirst[f]||(byFirst[f]=[])).push(keys[i])}searchReverseCache={map:rev,keys:keys,byFirst:byFirst};return searchReverseCache}
function reverseSearch(q){var source=String(q||'').trim().toLowerCase();if(!source)return '';if(Object.prototype.hasOwnProperty.call(reverseQueryCache,source))return reverseQueryCache[source];var data=buildSearchReverse();if(Object.prototype.hasOwnProperty.call(data.map,source))return reverseQueryCache[source]=data.map[source];var pool=data.byFirst[source.charAt(0)]||data.keys,best=null,i,k;for(i=0;i<pool.length;i++){k=pool[i];if(k.indexOf(source)>=0&&(!best||k.length<best.length))best=k}if(best)return reverseQueryCache[source]=data.map[best];var t=source,replacements=[];for(i=0;i<pool.length;i++){k=pool[i];if(t.indexOf(k)>=0)replacements.push(k)}replacements.sort(function(a,b){return b.length-a.length});for(i=0;i<replacements.length;i++){k=replacements[i];t=t.split(k).join(data.map[k])}return reverseQueryCache[source]=t}
function getLocale(){return lang==='es'?'es-ES':lang==='zh-CN'?'zh-CN':lang==='fil'?'fil-PH':'en-US'}
window.DCHI18N={getLanguage:function(){return lang},getLocale:getLocale,formatNumber:function(value,options){return new Intl.NumberFormat(getLocale(),options||{}).format(value)},formatCurrency:function(value,currency,options){var o=Object.assign({style:'currency',currency:currency||'USD',currencyDisplay:'narrowSymbol',useGrouping:true,minimumFractionDigits:2,maximumFractionDigits:2},options||{});return new Intl.NumberFormat(getLocale(),o).format(value)},formatPercent:function(value,options){return new Intl.NumberFormat(getLocale(),Object.assign({style:'percent'},options||{})).format(value)},formatDate:function(value,options){var d=value instanceof Date?value:new Date(value);return Number.isNaN(d.getTime())?String(value):new Intl.DateTimeFormat(getLocale(),options||{year:'numeric',month:'long',day:'numeric'}).format(d)},translate:function(s){return translateFor(s,lang)},translateFor:translateFor,setLanguage:function(x){x=normalizeLanguage(x);try{localStorage.setItem(KEY,x)}catch(e){}apply(x,true)},toEnglishSearch:reverseSearch,titles:TITLES,exact:EXACT,zh:ZH,fil:FIL};
function init(){lang=saved();mount();apply(lang,false);observer=new MutationObserver(function(ms){if(busy)return;pauseMutations();busy=true;try{for(var i=0;i<ms.length;i++){var m=ms[i];if(m.type==='characterData')applyTextNode(m.target,lang);else if(m.type==='attributes')applyAttrs(m.target,lang);else for(var j=0;j<m.addedNodes.length;j++)walk(m.addedNodes[j],lang)}}finally{busy=false;observeMutations()}});observeMutations();window.addEventListener('pageshow',function(e){if(e&&e.persisted)syncControl()})}
if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',init,{once:true});else init();
})();
