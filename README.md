# Lista pracowników – aplikacja CRUD (ASP.NET MVC)

## Opis projektu
Aplikacja webowa umożliwiająca zarządzanie listą pracowników.  
Projekt został wykonany jako **zadanie rekrutacyjne** i ma na celu zaprezentowanie
praktycznego wykorzystania technologii **ASP.NET MVC**, **AJAX** oraz **DataTables.js**
w kontekście klasycznej aplikacji CRUD.

Aplikacja jest responsywna, działa bez przeładowania strony i umożliwia:
- dodawanie,
- edycję,
- usuwanie pracowników,
- filtrowanie i wyszukiwanie danych,
- eksport danych do pliku CSV.

Projekt skupia się na **prostocie, czytelności kodu oraz poprawnym działaniu CRUD i DataTables**,
zgodnie z wytycznymi zadania.

---

## Wykorzystane technologie
- ASP.NET MVC (C#)
- Entity Framework Core
- SQL Server / LocalDB
- JavaScript / jQuery
- DataTables.js
- HTML5
- CSS
- Bootstrap
- AJAX
- Git

---

## Zakres funkcjonalny

### 1. Formularz dodawania i edycji pracownika
- Pola formularza:
  - Imię
  - Nazwisko
  - Stanowisko
  - Lokalizacja filii
  - Data rozpoczęcia pracy
  - Zarobki
- Wszystkie pola są wymagane
- Walidacja:
  - po stronie klienta (HTML5 / JavaScript)
  - po stronie serwera (DataAnnotations – ASP.NET MVC)
- Formularz wyświetlany w **modalu**

---

### 2. Lista pracowników – DataTables.js
- Dane pobierane jednorazowo przez AJAX
- Kolumny:
  - ID (ukryte)
  - Imię
  - Nazwisko
  - Stanowisko
  - Lokalizacja
  - Data rozpoczęcia pracy
  - Zarobki
  - Akcje (Edytuj / Usuń)
- Funkcje:
  - paginacja
  - sortowanie (domyślnie po nazwisku)
  - wyszukiwanie
  - interfejs w języku polskim
- Minimum 3 filtry:
  - stanowisko
  - lokalizacja
  - zakres zarobków

---

### 3. Operacje CRUD (AJAX)
- Dodawanie pracowników bez przeładowania strony
- Edycja danych pracownika
- Usuwanie pracownika
- Wszystkie operacje realizowane asynchronicznie (AJAX)

---

### 4. Backend – ASP.NET MVC
- Model `Employee` przechowujący dane pracowników
- Kontroler obsługujący endpointy:
  - lista pracowników
  - dodawanie
  - edycja
  - usuwanie
- Dane przechowywane w bazie danych (Entity Framework + LocalDB)
- Walidacja danych po stronie serwera

---

### 5. Eksport CSV
- Eksport **widocznych danych** z tabeli
- Separator `;`
- Kodowanie UTF-8 (obsługa polskich znaków)

---

### 6. UI
- Responsywny i czytelny interfejs
- Bootstrap do stylowania i responsywności
- Poprawne działanie na urządzeniach mobilnych

---

### 7. Stopka
- Stopka zawierająca imię i nazwisko autora

---

### 8. Git
- Repozytorium Git
- Sensowne commity
- README z opisem projektu i instrukcją uruchomienia

---

## Struktura projektu
- `Controllers` – kontrolery MVC
- `Models` – modele danych
- `Data` – DbContext (Entity Framework)
- `Views` – widoki Razor (`.cshtml`)
- `wwwroot/css` – pliki CSS
- `wwwroot/js` – JavaScript (DataTables, CRUD, AJAX)

---

## Wymagania
- .NET SDK (np. .NET 8 / .NET 10)
- Visual Studio 2022 lub nowsze
- SQL Server LocalDB

---

## Instrukcja uruchomienia lokalnie

1. **Sklonuj repozytorium**
   git clone <adres_repozytorium>
2. **Otwórz projekt w Visual Studio**
3. **Otwórz projekt w Visual Studio**
4. **Przywróć pakiety NuGet:**
   Update-Database
5. **Uruchom aplikację**
