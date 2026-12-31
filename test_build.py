import csv
import io
import unittest
from build import read, export, safe, fields


class CsvTest(unittest.TestCase):
    def test_download(self):
        with open('companies.csv',encoding='utf-8-sig',newline='') as f:
            original = read(f)
        with open('dist/filesure-all-companies.csv',encoding='utf-8-sig',newline='') as f:
            self.assertEqual(list(csv.DictReader(f,strict=True)),
                             [{k:safe(v) for k,v in row.items()} for row in original])

    def test_safety(self):
        for v in ['=5','+5','-5','@SUM',' \t=1','\rtest']:
            self.assertEqual(safe(v), "'"+v)
        self.assertEqual(safe('A-B'),'A-B')

    def test_quotes(self):
        item=dict.fromkeys(fields,'')
        item.update(company_number='01',name='A, "B"\nC')
        f=io.StringIO()
        export([item],f)
        self.assertEqual(read(io.StringIO(f.getvalue())),[item])

    def test_validation(self):
        header=','.join(fields)+'\n'
        record='001,Name,,,,,\n'
        for bad in ['wrong',header,header+'001,x',header+record*2,header+'001,"broken']:
            self.assertRaises((ValueError,csv.Error),read,io.StringIO(bad))
