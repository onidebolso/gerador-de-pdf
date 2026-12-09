import React from 'react';
import {
  Document,
  Page,
  StyleSheet,
  Text,
  View,
} from '@react-pdf/renderer';

const styles = StyleSheet.create({
  page: {
    paddingTop: 48,
    paddingBottom: 48,
    paddingHorizontal: 52,
    fontFamily: 'Helvetica',
    color: '#1d2939',
    fontSize: 11,
    lineHeight: 1.55,
  },
  eyebrow: {
    color: '#167d70',
    fontSize: 9,
    letterSpacing: 1.5,
    textTransform: 'uppercase',
    marginBottom: 12,
  },
  title: {
    fontSize: 27,
    lineHeight: 1.2,
    fontWeight: 'bold',
    color: '#101828',
    marginBottom: 8,
  },
  subtitle: {
    color: '#667085',
    fontSize: 11,
    marginBottom: 28,
  },
  divider: {
    borderBottomWidth: 1,
    borderBottomColor: '#e4e7ec',
    marginBottom: 24,
  },
  sectionTitle: {
    fontSize: 14,
    fontWeight: 'bold',
    color: '#101828',
    marginBottom: 8,
  },
  paragraph: {
    marginBottom: 18,
  },
  highlight: {
    backgroundColor: '#f0f8f6',
    borderLeftWidth: 3,
    borderLeftColor: '#167d70',
    padding: 14,
    marginBottom: 20,
  },
  footer: {
    position: 'absolute',
    bottom: 24,
    left: 52,
    right: 52,
    borderTopWidth: 1,
    borderTopColor: '#e4e7ec',
    paddingTop: 8,
    flexDirection: 'row',
    justifyContent: 'space-between',
    color: '#98a2b3',
    fontSize: 9,
  },
});

export default function ReportDocument({
  title,
  author,
  date,
  summary,
  highlights,
  conclusion,
}) {
  const nonEmptyHighlights = highlights.filter((highlight) => highlight.text.trim());

  return (
    <Document title={title || 'Relatório'} author={author || undefined}>
      <Page size="A4" style={styles.page}>
        <Text style={styles.eyebrow}>Relatório</Text>
        {title.trim() ? <Text style={styles.title}>{title}</Text> : null}
        {author.trim() || date ? (
          <Text style={styles.subtitle}>
            {[author.trim() ? `Preparado por ${author}` : '', date].filter(Boolean).join(' · ')}
          </Text>
        ) : null}
        <View style={styles.divider} />

        <Text style={styles.sectionTitle}>Resumo executivo</Text>
        {summary.trim() ? <Text style={styles.paragraph}>{summary}</Text> : null}

        {nonEmptyHighlights.length > 0 ? (
          <View>
            <Text style={styles.sectionTitle}>Parágrafos destacados</Text>
            {nonEmptyHighlights.map((highlight) => (
              <View key={highlight.id} style={styles.highlight}>
                <Text>{highlight.text}</Text>
              </View>
            ))}
          </View>
        ) : null}

        <Text style={styles.sectionTitle}>Conclusão</Text>
        {conclusion.trim() ? <Text style={styles.paragraph}>{conclusion}</Text> : null}

        <View style={styles.footer} fixed>
          <Text>{author.trim() || 'Relatório'}</Text>
          <Text render={({ pageNumber, totalPages }) => `${pageNumber} / ${totalPages}`} />
        </View>
      </Page>
    </Document>
  );
}
