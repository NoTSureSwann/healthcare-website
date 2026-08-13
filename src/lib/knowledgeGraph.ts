export interface GraphNode {
  id: string;
  label: string; // e.g. "Gejala", "Penyakit", "Tindakan"
  properties: Record<string, any>;
}

export interface GraphEdge {
  source: string;
  target: string;
  relationship: string; // e.g. "MENYEBABKAN", "MENGOBATI", "GEJALA_DARI"
}

// A simple in-memory mock of a Knowledge Graph database for Graph-RAG demonstration
export class MedicalKnowledgeGraph {
  nodes: Map<string, GraphNode> = new Map();
  edges: GraphEdge[] = [];

  constructor() {
    this.seedGraph();
  }

  addNode(node: GraphNode) {
    this.nodes.set(node.id, node);
  }

  addEdge(edge: GraphEdge) {
    this.edges.push(edge);
  }

  private seedGraph() {
    // Penyakit
    this.addNode({ id: 'P_DB', label: 'Penyakit', properties: { name: 'Demam Berdarah', severity: 'Tinggi' } });
    this.addNode({ id: 'P_TY', label: 'Penyakit', properties: { name: 'Tifus', severity: 'Sedang' } });
    this.addNode({ id: 'P_FLU', label: 'Penyakit', properties: { name: 'Influenza', severity: 'Rendah' } });

    // Gejala
    this.addNode({ id: 'G_DEMAM', label: 'Gejala', properties: { name: 'Demam Tinggi' } });
    this.addNode({ id: 'G_BINTIK', label: 'Gejala', properties: { name: 'Bintik Merah' } });
    this.addNode({ id: 'G_MUAL', label: 'Gejala', properties: { name: 'Mual/Muntah' } });
    this.addNode({ id: 'G_PILEK', label: 'Gejala', properties: { name: 'Hidung Tersumbat' } });

    // Tindakan
    this.addNode({ id: 'T_CAIRAN', label: 'Tindakan', properties: { name: 'Banyak Minum Air/Oralit' } });
    this.addNode({ id: 'T_ISTIRAHAT', label: 'Tindakan', properties: { name: 'Istirahat Total' } });
    this.addNode({ id: 'T_IGD', label: 'Tindakan', properties: { name: 'Segera ke IGD' } });

    // Edges (Hubungan)
    this.addEdge({ source: 'G_DEMAM', target: 'P_DB', relationship: 'GEJALA_DARI' });
    this.addEdge({ source: 'G_BINTIK', target: 'P_DB', relationship: 'GEJALA_DARI' });
    this.addEdge({ source: 'G_DEMAM', target: 'P_TY', relationship: 'GEJALA_DARI' });
    this.addEdge({ source: 'G_MUAL', target: 'P_TY', relationship: 'GEJALA_DARI' });
    this.addEdge({ source: 'G_DEMAM', target: 'P_FLU', relationship: 'GEJALA_DARI' });
    this.addEdge({ source: 'G_PILEK', target: 'P_FLU', relationship: 'GEJALA_DARI' });

    this.addEdge({ source: 'P_DB', target: 'T_CAIRAN', relationship: 'BUTUH_TINDAKAN' });
    this.addEdge({ source: 'P_DB', target: 'T_IGD', relationship: 'BUTUH_TINDAKAN_DARURAT' });
    this.addEdge({ source: 'P_TY', target: 'T_ISTIRAHAT', relationship: 'BUTUH_TINDAKAN' });
    this.addEdge({ source: 'P_FLU', target: 'T_ISTIRAHAT', relationship: 'BUTUH_TINDAKAN' });
  }

  // Traversal Method: Find diseases related to an array of symptom keywords
  public queryBySymptoms(symptomsQuery: string[]): any {
    const matchedSymptoms = Array.from(this.nodes.values()).filter(
      n => n.label === 'Gejala' && symptomsQuery.some(q => n.properties.name.toLowerCase().includes(q.toLowerCase()))
    );

    if (matchedSymptoms.length === 0) return { message: "Gejala tidak ditemukan di Knowledge Graph." };

    const possibleDiseases: Map<string, { node: GraphNode, score: number, matchedSymptoms: string[], actions: string[] }> = new Map();

    matchedSymptoms.forEach(symptom => {
      // Temukan penyakit yang berhubungan dengan gejala ini
      const relatedEdges = this.edges.filter(e => e.source === symptom.id && e.relationship === 'GEJALA_DARI');
      
      relatedEdges.forEach(edge => {
        const diseaseId = edge.target;
        const diseaseNode = this.nodes.get(diseaseId);
        
        if (diseaseNode) {
          if (!possibleDiseases.has(diseaseId)) {
            possibleDiseases.set(diseaseId, { node: diseaseNode, score: 0, matchedSymptoms: [], actions: [] });
          }
          const entry = possibleDiseases.get(diseaseId)!;
          entry.score += 1;
          entry.matchedSymptoms.push(symptom.properties.name);
          
          // Cari tindakan untuk penyakit ini
          const actionEdges = this.edges.filter(e => e.source === diseaseId && e.relationship.startsWith('BUTUH_TINDAKAN'));
          actionEdges.forEach(actEdge => {
            const actNode = this.nodes.get(actEdge.target);
            if (actNode && !entry.actions.includes(actNode.properties.name)) {
              entry.actions.push(actNode.properties.name);
            }
          });
        }
      });
    });

    const results = Array.from(possibleDiseases.values())
      .sort((a, b) => b.score - a.score)
      .map(entry => ({
        penyakit: entry.node.properties.name,
        kecocokan_gejala: entry.matchedSymptoms,
        tingkat_keparahan: entry.node.properties.severity,
        rekomendasi_tindakan: entry.actions
      }));

    return { 
      context: "Graph RAG Retrieval Result",
      matched_symptoms: matchedSymptoms.map(s => s.properties.name),
      possible_conditions: results
    };
  }
}

export const medicalKG = new MedicalKnowledgeGraph();
