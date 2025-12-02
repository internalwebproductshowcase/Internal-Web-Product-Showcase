document.addEventListener('DOMContentLoaded', () => {
    const questionnaireForm = document.getElementById('questionnaire');
    const evaluationContent = document.getElementById('evaluation-content');
    const copyButton = document.getElementById('copy-button');
    const clearButton = document.getElementById('clear-button');

    console.log('Script iniciado. Elementos carregados:', { questionnaireForm, evaluationContent, copyButton, clearButton });

    const inputs = {
        erpName: document.getElementById('erp-name'),
        marketplaceName: document.getElementById('marketplace-name')
    };

    // Links
    const disclaimerLink = "https://basedeconhecimento.tray.com.br/hc/pt-br/articles/31485148645659-Declara%C3%A7%C3%B5es-de-Limita%C3%A7%C3%B5es-V3-Multi-CD-Beta";
    const apiLink = "https://developers.tray.com.br/#api-de-multicd";
    const m8Link = "https://aplicativos.tray.com.br/aplicativo/erpm8cloud";
    const blingLink = "https://ajuda.bling.com.br/hc/pt-br/articles/30906225013527-Como-trabalhar-com-m%C3%BAltiplos-dep%C3%B3sitos-na-Tray";
    const winthorLink = "https://aplicativos.tray.com.br/aplicativo/omnia-integracao-erp-winthor";

    // ESTRUTURA DE TEXTO
    const textBlocks = {
        intro: `Analisando as respostas do formulário e os recursos que a loja vai utilizar, até o momento ela atende aos critérios básicos para utilização do MultiCD. No entanto, é necessário se atentar aos seguintes detalhes sobre a operação:`,
        
        erp: {
            nao: {
                title: 'Gestão de Estoque (Sem ERP)',
                text: `É possível iniciar a operação com o MultiCD sem integrar a loja a um ERP, pois o aplicativo funcionará normalmente. Contudo, é fundamental que toda a operação permaneça sem um ERP até que seja escolhida uma solução compatível. Conectar um sistema não homologado pode causar falhas graves de estoque e faturamento.`,
                subItems: []
            },
            'emissor-tray': {
                title: 'Emissor de Nota Fiscal Tray',
                text: `Essa integração está em fase de compatibilização, porém ainda não há uma previsão de quando será concluído. Atualmente existem 3 ERPs adequados ao Multi CD que são: 
<a href="${blingLink}" target="_blank">Bling</a>; 
<a href="${m8Link}" target="_blank">M8 CLOUD (M8 Sistemas)</a> e 
<a href="${winthorLink}" target="_blank">Winthor (CM Soluções)</a>`,
                subItems: []
            },
            compativel: {
                title: 'Integração com ERP (Compatível)',
                text: `A loja utiliza um ERP que possui integração com o aplicativo. Atualmente existem 3 ERPs adequados ao Multi CD que são: 
<a href="${blingLink}" target="_blank">Bling</a>; 
<a href="${m8Link}" target="_blank">M8 CLOUD (M8 Sistemas)</a> e 
<a href="${winthorLink}" target="_blank">Winthor (CM Soluções)</a>`,
                subItems: []
            },
            incompativel: (erpName) => ({
                title: `Integração com ERP (${erpName || 'Não Compatível'})`,
                text: `O ERP ${erpName || 'informado'} precisa ser avaliado pela respectiva empresa. Mesmo que já possuam integração com a Tray, será necessário realizar adequações para o MultiCD. As principais rotinas a serem ajustadas são:`,
                subItems: [
                    `A atualização de estoque, que deve ocorrer individualmente por CD.`,
                    `A importação de pedidos, que precisa reconhecer pedidos divididos (split).`,
                    `A emissão de NFe, que deve consultar a origem de cada envio para usar o CNPJ correto.`,
                    `Recomenda-se enviar a documentação de APIs para que a equipe do ERP avalie a implementação: <a href="${apiLink}" target="_blank">Documentação das APIs para integração</a>`
                ]
            }),
            risco: {
                title: 'Ativação com ERP Não Compatível (Ciente dos Riscos)',
                // TEXTO ALTERADO: "Podemos liberar..." -> "É possível utilizar..."
                text: `<span class="text-danger">(Alternativa Não Recomendada)</span> É possível utilizar a função, mas é fundamental estar ciente dos riscos e limitações. A alternativa recomendada é interromper as atualizações de estoque do seu ERP e gerenciar tudo manualmente pela plataforma MultiCD. Continuar com o ERP não adaptado enviando dados causará os seguintes problemas:`,
                subItems: [
                    `<strong>Inconsistência Grave de Estoque:</strong> O ERP não consegue direcionar a quantidade para um Centro de Distribuição (CD) específico. Por exemplo: Se um produto tem 10 unidades (5 no CD A e 5 no CD B), e o ERP envia uma atualização para "2 unidades", o sistema não sabe de qual CD (A ou B) deve deduzir o estoque, criando um impasse. O contrário também é problemático: se o ERP aumenta o estoque para 20, ele cria um "estoque fantasma" de 10 unidades sem uma origem definida. Isso pode gerar problemas na inteligência de onde estão os estoques, afetando o cálculo de frete e a disponibilidade de produtos.`,
                    `<strong>Falha no Processamento de Pedidos (Splits):</strong> O ERP não saberá interpretar pedidos divididos, podendo importar apenas o "pedido pai" ou tratar os "pedidos filhos" de forma incorreta, levando a falhas no faturamento e envios duplicados.`,
                    `<strong>Possíveis erros fiscais na Emissão de NF:</strong> O ERP poderá gerar uma única nota fiscal do CNPJ/endereço padrão, ignorando a origem fiscal correta de cada CD, o que pode gerar problemas tributários.`,
                    `<strong>Geração Incorreta de Etiquetas:</strong> O sistema poderá gerar etiquetas com o endereço da origem do envio incorretamente para cada respectiva origem de um pedido, pois a origem pode variar entre os CDs.`,
                    `<strong>Riscos Imprevistos:</strong> Entre outras rotinas que seu ERP/Hub pode ter que podem ser impactadas, pois não é possível prever todos os cenários.`,
                    // TEXTO ALTERADO: Mudança de "Formalização por email" para "Responsabilidade do Lojista"
                    `<strong>Responsabilidade do Lojista:</strong> Ao prosseguir com esta configuração, o lojista declara estar ciente dos riscos citados e assume total responsabilidade por eventuais inconsistências de dados, falhas de estoque e problemas fiscais decorrentes da utilização de um sistema não homologado.`
                ]
            }
        },

        etiqueta: {
            compatibilizando: {
                title: 'Emissão de Etiquetas',
                // TEXTO ALTERADO: "não temos previsão" -> "não há previsão"
                text: `As etiquetas para (Tray Envios, Melhor Envio, Frenet ou Frete Rápido) estão em fase de compatibilização, e ainda não há uma previsão de quando será concluído.`,
                subItems: []
            },
            outro: {
                title: 'Emissão de Etiquetas',
                text: `É importante entender melhor com o sistema terceiro como as etiquetas serão utilizadas, pois pode haver incompatibilidade com alguns sistemas, já que os pedidos podem ter uma origem diferente em diferentes momentos.`,
                subItems: []
            }
        },

        shipping: {
            gateway: {
                title: 'Gateways de Frete (Ex: Tray Envios, Frenet ...) ou Transportadoras (Ex: Jadlog)',
                text: `É necessário validar com a transportadora (em caso de integração direta) se o contrato permite postar objetos de endereços diferentes (múltiplos CDs). Algumas transportadoras podem recusar a postagem ou aplicar tarifas divergentes.
Caso utilize um hub de fretes (como Frenet, Melhor Envio, etc.), além desta validação, é necessário verificar se os recursos internos desse hub são compatíveis com a seleção de múltiplas origens de envio.`,
                subItems: []
            },
            intl: {
                title: 'Formas de Envio (Frete Internacional)',
                text: `Envios/fretes internacionais não estão 100% compatibilizados com o MultiCD.`,
                subItems: [
                    `Não consegue decidir se os itens devem ser enviados separadamente ou consolidados em um único CD antes do envio.`,
                    `Não calcula corretamente os impostos de importação para pacotes que saem de diferentes origens.`,
                    `Embora algumas cotações possam funcionar, é fundamental validar a configuração muito bem antes de colocá-la em produção. Podem ocorrer inconsistências e, caso haja problemas, a plataforma calculará o frete como se não houvesse MultiCD ativo (usando apenas o endereço principal).`
                ]
            },
            drop: {
                title: 'Formas de Envio (Dropshipping)',
                // TEXTO ALTERADO: Adicionado instrução para contato
                text: `É necessário entender melhor a intenção de uso do MultiCD em conjunto com o modelo de dropshipping, pois podem existir incompatibilidades. Entre em contato com nossa equipe para saber mais detalhes antes de prosseguir.
O Dropshipping Nacional (Operação Triangular), onde fornecedores nacionais emitem nota e fazem o envio, é mais compatível com o MultiCD, permitindo tratar cada fornecedor como um CD.`,
                subItems: []
            }
        },
        
        marketplace: {
            sim: {
                title: 'Vendas via Marketplace',
                text: `O aplicativo possui limitações importantes relacionadas ao marketplace. A baixa de estoque de vendas realizadas em canais externos ocorrerá SEMPRE no CD principal, independentemente de onde o estoque físico esteja. É crucial revisar o documento com todas as limitações para validar se a operação faz sentido para a loja.
<a href="${disclaimerLink}" target="_blank">Disclaimer de Limitações V3 - MultiCD [Beta]</a>`,
                subItems: []
            }
        },

        b2b: {
            sim: {
                title: 'Recursos B2B',
                // TEXTO ALTERADO: Adicionado instrução para contato
                text: `Alguns aplicativos de B2B (como perfis de cliente e configurações de frete) ainda não estão compatibilizados para o funcionamento em conjunto com o MultiCD. Entre em contato com nossa equipe para saber mais detalhes e validar a compatibilidade antes de prosseguir.`,
                subItems: []
            }
        },

        impostos: {
            sim: {
                title: 'Recursos de Impostos',
                // TEXTO ALTERADO: Adicionado instrução para contato
                text: `O módulo de Impostos avançados da plataforma (com repasse de valores no checkout) ainda não é compatível com o MultiCD. Recomenda-se entrar em contato com nossa equipe para avaliar o cenário específico antes de prosseguir.`,
                subItems: []
            }
        },

        outro: {
            title: 'Limitações Gerais (Versão Beta)',
            text: `Como o MultiCD ainda está em fase beta, algumas soluções estão sendo adaptadas gradualmente e possuem limitações. É importante revisar o documento com todas as restrições do aplicativo para validar se faz sentido prosseguir com a ativação.
<a href="${disclaimerLink}" target="_blank">Disclaimer de Limitações V3 - MultiCD [Beta]</a>`,
            subItems: []
        }
    };

    const generateEvaluation = () => {
        const formData = new FormData(questionnaireForm);
        const data = Object.fromEntries(formData.entries());

        console.log('Dados do formulário coletados:', data);

        let analysisPoints = [];

        // ERP
        if (data.erp) {
            const block = textBlocks.erp[data.erp];
            if (typeof block === 'function') {
                const erpName = inputs.erpName.value.trim();
                analysisPoints.push(block(erpName));
            } else {
                analysisPoints.push(block);
            }
        }

        // Etiqueta
        if (data.etiqueta && data.etiqueta !== 'manual') {
            analysisPoints.push(textBlocks.etiqueta[data.etiqueta]);
        }
        
        // Shipping (Checkbox)
        if (data['shipping-gateway']) {
            analysisPoints.push(textBlocks.shipping.gateway);
        }
        if (data['shipping-intl']) {
            analysisPoints.push(textBlocks.shipping.intl);
        }
        if (data['shipping-drop']) {
            analysisPoints.push(textBlocks.shipping.drop);
        }
        // data['shipping-table'] é ignorado de propósito

        // Marketplace
        if (data.marketplace === 'sim') {
            analysisPoints.push(textBlocks.marketplace.sim);
        }

        // B2B
        if (data.b2b === 'sim') {
            analysisPoints.push(textBlocks.b2b.sim);
        }

        // Impostos
        if (data.impostos === 'sim') {
            analysisPoints.push(textBlocks.impostos.sim);
        }

        // Montar o HTML final
        if (analysisPoints.length > 0) {
            let listItemsHTML = analysisPoints.map(point => {
                let subItemsHTML = '';
                if (point.subItems && point.subItems.length > 0) {
                    subItemsHTML = `<ul>${point.subItems.map(item => `<li>${item}</li>`).join('')}</ul>`;
                }
                // NOVO FORMATO: <li><strong>TÍTULO</strong> - TEXTO... [SUB-LISTA]</li>
                return `<li><strong>${point.title}</strong> - ${point.text}${subItemsHTML}</li>`;
            }).join('');
            
            listItemsHTML += `<li><strong>${textBlocks.outro.title}</strong> - ${textBlocks.outro.text}</li>`;

            evaluationContent.innerHTML = `
                <p class="intro-paragraph">${textBlocks.intro}</p>
                <ul>${listItemsHTML}</ul>
            `;
        } else {
            evaluationContent.innerHTML = `<p class="placeholder">A avaliação da loja aparecerá aqui assim que você começar a responder o questionário.</p>`;
        }

        console.log('HTML da avaliação gerado:', evaluationContent.innerHTML);
    };
    
    const handleInputChange = (event) => {
        console.log(`Input alterado: '${event.target.name}', Valor: '${event.target.value}'`);
        const { name, value, type } = event.target;

        if (type === 'radio' || type === 'checkbox') {
            if (name === 'erp') {
                inputs.erpName.style.display = (value === 'incompativel') ? 'block' : 'none';
            }
            if (name === 'marketplace') {
                inputs.marketplaceName.style.display = value === 'sim' ? 'block' : 'none';
            }
        }
        
        generateEvaluation();
    };

    // FUNÇÃO DE CÓPIA TOTALMENTE REFEITA PARA SUPORTAR RICH TEXT (HTML)
    const copyToClipboard = async () => {
        const introEl = evaluationContent.querySelector('.intro-paragraph');
        const listEl = evaluationContent.querySelector('ul');

        if (!introEl || !listEl) {
            alert('Nenhuma análise para copiar.');
            return;
        }

        // 1. Criar a versão HTML (Rich Text)
        const htmlText = introEl.outerHTML + listEl.outerHTML;

        // 2. Criar a versão Texto Plano (Fallback)
        let plainText = introEl.innerText + "\n\n";
        const listItems = evaluationContent.querySelectorAll('li');
        
        listItems.forEach(item => {
            const contentClone = item.cloneNode(true);
            const titleEl = contentClone.querySelector('strong');
            const subListEl = contentClone.querySelector('ul');
            
            let title = titleEl ? titleEl.innerText : '';
            let mainText = '';
            
            if (titleEl) titleEl.remove();
            if (subListEl) subListEl.remove();
            
            mainText = contentClone.innerText.trim(); 
            
            plainText += `• ${title} ${mainText}\n`;

            if (subListEl) {
                subListEl.querySelectorAll('li').forEach(subItem => {
                    plainText += `    • ${subItem.innerText}\n`;
                });
            }
            plainText += "\n";
        });

        console.log("--- Texto Plano (Fallback) --- \n", plainText);
        console.log("--- HTML (Rich Text) --- \n", htmlText);

        try {
            const blobHtml = new Blob([htmlText], { type: 'text/html' });
            const blobText = new Blob([plainText], { type: 'text/plain' });
            
            const clipboardItem = new ClipboardItem({
                'text/html': blobHtml,
                'text/plain': blobText
            });

            await navigator.clipboard.write([clipboardItem]);
            
            copyButton.textContent = 'Copiado!';
            setTimeout(() => {
                copyButton.textContent = 'Copiar Análise';
            }, 2000);

        } catch (err) {
            console.error('Erro ao copiar Rich Text: ', err);
            try {
                await navigator.clipboard.writeText(plainText);
                copyButton.textContent = 'Copiado (Texto)!';
                setTimeout(() => {
                    copyButton.textContent = 'Copiar Análise';
                }, 2000);
            } catch (fallbackErr) {
                 console.error('Erro no fallback de cópia: ', fallbackErr);
                 alert('Não foi possível copiar a análise.');
            }
        }
    };

    const clearForm = () => {
        console.log('Limpando formulário...');
        questionnaireForm.reset();
        inputs.erpName.style.display = 'none';
        inputs.marketplaceName.style.display = 'none';
        generateEvaluation(); 
    };

    questionnaireForm.addEventListener('change', handleInputChange);
    questionnaireForm.addEventListener('keyup', handleInputChange);
    copyButton.addEventListener('click', copyToClipboard);
    clearButton.addEventListener('click', clearForm);
});