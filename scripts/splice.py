"""Helpers to derive screens/live/*.tsx from screens/generated/*.tsx (used once per screen)."""
import re, sys

class Doc:
    def __init__(self, name):
        self.L = open(f'screens/generated/{name}.tsx').read().split('\n')
        self.name = name
    @staticmethod
    def ind(l): return len(l) - len(l.lstrip())
    def find(self, needle, start=0, exact=False):
        for i in range(start, len(self.L)):
            if (self.L[i].strip() == needle) if exact else (needle in self.L[i]):
                return i
        raise ValueError(f'not found: {needle}')
    def close(self, i):
        tag = re.match(r'\s*<([A-Za-z]+)', self.L[i]).group(1)
        n = self.ind(self.L[i])
        for j in range(i + 1, len(self.L)):
            if self.ind(self.L[j]) == n and self.L[j].strip() == f'</{tag}>':
                return j
        raise ValueError('no close for ' + self.L[i])
    def replace_el(self, needle, new, start=0):
        i = self.find(needle, start); j = self.close(i)
        self.L[i:j + 1] = [' ' * self.ind(self.L[i]) + x for x in new.split('\n')]
    def replace_children(self, needle, new, start=0):
        i = self.find(needle, start); j = self.close(i)
        pad = ' ' * (self.ind(self.L[i]) + 2)
        self.L[i + 1:j] = [pad + x for x in new.split('\n')]
    def insert_first_child(self, needle, new, start=0):
        i = self.find(needle, start)
        pad = ' ' * (self.ind(self.L[i]) + 2)
        self.L[i + 1:i + 1] = [pad + x for x in new.split('\n')]
    def text(self, old, new, start=0):
        i = self.find('{' + '"' + old + '"' + '}', start)
        self.L[i] = self.L[i].replace('{"' + old + '"}', new)
    def save(self, header, imports, out=None, keep_script=True):
        s = '\n'.join(self.L)
        s = re.sub(r'// Generated from.*\n// copy it out.*\n', f'// {header}\n{imports}\n', s)
        if not keep_script:
            s = s.replace('"use client";\n', '').replace('import { useStitchScript } from "@/components/useStitchScript";\n', '')
            s = re.sub(r'const SCRIPT = .*\n\n', '', s).replace('  useStitchScript(SCRIPT);\n', '')
        open(f'screens/live/{out or self.name}.tsx', 'w').write(s)
